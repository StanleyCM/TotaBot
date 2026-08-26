const {
    Client,
    Events,
    GatewayIntentBits
} = require('discord.js');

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

// Animaciones aleatorias de Tota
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

// Animación de "pero pusieron la cancion"
const gifCancion = {
    url: 'https://media.tenor.com/iI0Hwet6FxYAAAPo/dancing-steve.mp4',
    nombre: 'dancing-steve.mp4'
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

client.once(Events.ClientReady, bot => {
    console.log(`Tota está online como ${bot.user.tag}`);
});

client.on(Events.MessageCreate, async message => {
    // Evita que responda a otros bots o a sí mismo
    if (message.author.bot) return;

    const contenido = normalizarMensaje(message.content);

    try {
        // Responde "so" solo cuando el mensaje completo es "que"
        if (contenido === 'que') {
            await message.channel.send('so');
            return;
        }

        // Detecta hola y variantes de holi en cualquier parte
        const esSaludo =
            /\b(hola|holi\w*)\b/.test(contenido);

        if (esSaludo) {
            const respuestaAleatoria =
                respuestasHola[
                    Math.floor(
                        Math.random() * respuestasHola.length
                    )
                ];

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
                respuestasCallate[
                    Math.floor(
                        Math.random() * respuestasCallate.length
                    )
                ];

            await message.channel.send(respuestaAleatoria);
            return;
        }

        // Envía un GIF aleatorio cuando dicen "tota" o "totita"
        if (frasesTota.includes(contenido)) {
            const gifElegido =
                gifsTota[
                    Math.floor(
                        Math.random() * gifsTota.length
                    )
                ];

            await enviarArchivo(
                message.channel,
                gifElegido
            );

            return;
        }

        // Envía la animación de Steve bailando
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