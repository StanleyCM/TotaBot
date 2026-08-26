const {
    Client,
    Events,
    GatewayIntentBits
} = require('discord.js');

const cron = require('node-cron');

require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates
    ]
});

// Canal para las publicaciones diarias
const canalPublicacionId = '1536463510220054538';

// Enlaces programados
const enlaceOnceAM =
    'https://x.com/ByMake_2/status/2092256831959671038?s=20';

const enlaceDosTreintaYTresAM =
    'https://x.com/slendermmn/status/2092356663319908598?s=20';

// Formas de escribir "que"
const frasesQue = [
    'que',
    'q',
    'qe',
    'ke',
    'k'
];

// Respuestas aleatorias para los saludos
const respuestasHola = [
    'Que onda',
    'Como tan muchacho',
    'Hola muchacho',
    'Hola papi'
];

// Respuestas para "como tan muchacho"
const respuestasMuchachos = [
    'Como ta muchachito',
    'Como tan muchacho',
    'Como ta mamaguevo',
    'Como ta mamañema'
];

let siguienteRespuesta = 0;

// Respuestas para "callate"
const respuestasCallate = [
    'Callate mamañema',
    'Callate mamaguevo',
    'Callate azaroso'
];

const frasesCallate = [
    'callate',
    'callate mamaguevo',
    'callate mamanema',
    'callate mamaguevazo'
];

// Palabras que activan los GIFs de Tota
const frasesTota = [
    'tota',
    'totita'
];

// GIFs aleatorios de Tota
const gifsTota = [
    {
        url: 'https://media1.tenor.com/m/oxbWaPf-jZwAAAAd/kita-beating-off-bocchi-kita.gif',
        nombre: 'tota-1.gif'
    },
    {
        url: 'https://gif.fxtwitter.com/tweet_video/GzfraEbagAAhAtL.webp',
        nombre: 'tota-2.webp'
    }
];

// GIFs aleatorios para "noni"
const gifsNoni = [
    {
        url: 'https://static2.klipy.com/ii/d7aec6f6f171607374b2065c836f92f4/87/de/mxZJGdfJ.gif',
        nombre: 'noni-1.gif'
    },
    {
        url: 'https://static2.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/c9/01/ItdcmmVQ0SPi0.gif',
        nombre: 'noni-2.gif'
    }
];

// GIF de "pero pusieron la cancion"
const gifCancion = {
    url: 'https://media.tenor.com/iI0Hwet6FxYAAAAM/dancing-steve.gif',
    nombre: 'dancing-steve.gif'
};

// GIF para "hmmm" y "mmm"
const gifHmm = {
    url: 'https://static2.klipy.com/ii/d6b0ce929193df3c242ac34b5654d2ce/1d/dd/iZFzrJUt.gif',
    nombre: 'minecraft-villager.gif'
};

// Normaliza los mensajes
function normalizarMensaje(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replace(/[¿?¡!.,]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// Descarga y envía una animación como archivo
async function enviarArchivo(canal, archivo) {
    const descarga = await fetch(archivo.url);

    if (!descarga.ok) {
        throw new Error(
            `No se pudo descargar ${archivo.nombre}`
        );
    }

    const buffer = Buffer.from(
        await descarga.arrayBuffer()
    );

    await canal.send({
        files: [
            {
                attachment: buffer,
                name: archivo.nombre
            }
        ]
    });
}

// Elige un elemento aleatorio
function elegirAleatorio(lista) {
    return lista[
        Math.floor(Math.random() * lista.length)
    ];
}

// Envía un enlace programado al canal configurado
async function enviarEnlaceProgramado(enlace, nombre) {
    try {
        const canal = await client.channels.fetch(
            canalPublicacionId
        );

        if (!canal || !canal.isTextBased()) {
            console.error(
                'El canal de publicación no es válido'
            );

            return;
        }

        await canal.send(enlace);

        console.log(
            `${nombre} enviado correctamente`
        );
    } catch (error) {
        console.error(
            `Error al enviar ${nombre}:`,
            error
        );
    }
}

client.once(Events.ClientReady, bot => {
    console.log(`Tota está online como ${bot.user.tag}`);

    // Primer enlace: 11:00 a. m. de República Dominicana
    cron.schedule(
        '0 11 * * *',
        () => {
            enviarEnlaceProgramado(
                enlaceOnceAM,
                'Enlace de las 11:00 a. m.'
            );
        },
        {
            timezone: 'America/Santo_Domingo'
        }
    );

    // Segundo enlace: 2:33 a. m. de República Dominicana
    cron.schedule(
        '33 2 * * *',
        () => {
            enviarEnlaceProgramado(
                enlaceDosTreintaYTresAM,
                'Enlace de las 2:33 a. m.'
            );
        },
        {
            timezone: 'America/Santo_Domingo'
        }
    );

    console.log(
        'Publicaciones programadas para las 11:00 a. m. y 2:33 a. m.'
    );
});

client.on(Events.MessageCreate, async message => {
    // Evita que responda a otros bots o a sí mismo
    if (message.author.bot) return;

    const contenido = normalizarMensaje(message.content);

    try {
        // Responde "so" cuando el mensaje sea que, q, qe, ke o k
        if (frasesQue.includes(contenido)) {
            await message.channel.send('so');
            return;
        }

        // Detecta variantes como "hmmm" y "mmm"
        const esHmm =
            /^h?m{2,}$/.test(contenido);

        if (esHmm) {
            await enviarArchivo(
                message.channel,
                gifHmm
            );

            return;
        }

        // Detecta "noni" en cualquier parte del mensaje
        const contieneNoni =
            /\bnoni\b/.test(contenido);

        if (contieneNoni) {
            const gifElegido = elegirAleatorio(gifsNoni);

            await enviarArchivo(
                message.channel,
                gifElegido
            );

            return;
        }

        // Detecta hola y variantes de holi
        const esSaludo =
            /\b(hola|holi\w*)\b/.test(contenido);

        if (esSaludo) {
            const respuestaAleatoria =
                elegirAleatorio(respuestasHola);

            await message.channel.send(respuestaAleatoria);
            return;
        }

        // Alterna las respuestas de "como tan muchacho"
        if (contenido === 'como tan muchacho') {
            await message.reply(
                respuestasMuchachos[siguienteRespuesta]
            );

            siguienteRespuesta =
                (siguienteRespuesta + 1) %
                respuestasMuchachos.length;

            return;
        }

        // Respuestas aleatorias para "callate"
        if (frasesCallate.includes(contenido)) {
            const respuestaAleatoria =
                elegirAleatorio(respuestasCallate);

            await message.channel.send(respuestaAleatoria);
            return;
        }

        // Envía un GIF aleatorio para "tota" o "totita"
        if (frasesTota.includes(contenido)) {
            const gifElegido = elegirAleatorio(gifsTota);

            await enviarArchivo(
                message.channel,
                gifElegido
            );

            return;
        }

        // Envía el GIF de Steve bailando
        if (contenido === 'pero pusieron la cancion') {
            await enviarArchivo(
                message.channel,
                gifCancion
            );

            return;
        }
    } catch (error) {
        console.error('Error al responder:', error);
    }
});

if (!process.env.DISCORD_TOKEN) {
    console.error(
        'No se encontró DISCORD_TOKEN en el archivo .env'
    );

    process.exit(1);
}

client.login(process.env.DISCORD_TOKEN)
    .catch(error => {
        console.error('Error al conectar Tota:', error);
    });