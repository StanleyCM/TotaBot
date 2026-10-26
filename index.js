const {
    Client,
    Events,
    GatewayIntentBits
} = require('discord.js');

const path = require('node:path');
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

// Publicación de las 11:00 a. m.
const enlaceOnceAM =
    'https://x.com/ByMake_2/status/2092256831959671038?s=20';

// Publicación de las 2:33 a. m.
const publicacionDosTreintaYTresId =
    '2092356663319908598';

// Formas de escribir "que"
const frasesQue = [
    'que',
    'q',
    'qe',
    'ke',
    'k'
];

// Formas exactas para activar los GIFs de 67
const frases67 = [
    '67',
    'six seven'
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

// Archivos aleatorios de Tota
const gifsTota = [
    {
        ruta: path.join(
            __dirname,
            'img',
            'tota-1.gif'
        ),
        nombre: 'tota-1.gif'
    },
    {
        ruta: path.join(
            __dirname,
            'img',
            'tota-3.webp'
        ),
        nombre: 'tota-3.webp'
    },
    {
        ruta: path.join(
            __dirname,
            'img',
            'tota-4.gif'
        ),
        nombre: 'tota-4.gif'
    }
];

// GIFs aleatorios para "noni"
const gifsNoni = [
    {
        ruta: path.join(
            __dirname,
            'img',
            'noni-1.gif'
        ),
        nombre: 'noni-1.gif'
    },
    {
        ruta: path.join(
            __dirname,
            'img',
            'noni-2.gif'
        ),
        nombre: 'noni-2.gif'
    }
];

// GIFs aleatorios para "67" y "six seven"
const gifs67 = [
    {
        ruta: path.join(
            __dirname,
            'img',
            '67-1.gif'
        ),
        nombre: '67-1.gif'
    },
    {
        ruta: path.join(
            __dirname,
            'img',
            '67-2.gif'
        ),
        nombre: '67-2.gif'
    },
    {
        ruta: path.join(
            __dirname,
            'img',
            '67-3.gif'
        ),
        nombre: '67-3.gif'
    },
    {
        ruta: path.join(
            __dirname,
            'img',
            '67-4.gif'
        ),
        nombre: '67-4.gif'
    }
];

// GIF de "pero pusieron la cancion"
const gifCancion = {
    ruta: path.join(
        __dirname,
        'img',
        'dancing-steve.gif'
    ),
    nombre: 'dancing-steve.gif'
};

// GIF para "hmmm" y "mmm"
const gifHmm = {
    ruta: path.join(
        __dirname,
        'img',
        'minecraft-villager.gif'
    ),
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

// Envía una animación guardada en la carpeta img
async function enviarArchivo(canal, archivo) {
    await canal.send({
        files: [
            {
                attachment: archivo.ruta,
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

// Obtiene el canal de las publicaciones
async function obtenerCanalPublicacion() {
    const canal = await client.channels.fetch(
        canalPublicacionId
    );

    if (!canal || !canal.isTextBased()) {
        throw new Error(
            'El canal de publicación no es válido'
        );
    }

    return canal;
}

// Envía el enlace diario de las 11:00 a. m.
async function enviarEnlaceOnceAM() {
    try {
        const canal = await obtenerCanalPublicacion();

        await canal.send(enlaceOnceAM);

        console.log(
            'Enlace de las 11:00 a. m. enviado correctamente'
        );
    } catch (error) {
        console.error(
            'Error al enviar el enlace de las 11:00 a. m.:',
            error
        );
    }
}

// Determina la extensión de la foto
function obtenerExtensionFoto(tipoContenido) {
    if (tipoContenido.includes('png')) {
        return 'png';
    }

    if (tipoContenido.includes('webp')) {
        return 'webp';
    }

    if (tipoContenido.includes('gif')) {
        return 'gif';
    }

    return 'jpg';
}

// Obtiene y envía directamente la foto del post
async function enviarFotoDosTreintaYTresAM() {
    try {
        const canal = await obtenerCanalPublicacion();

        const respuestaPublicacion = await fetch(
            `https://api.fxtwitter.com/status/${publicacionDosTreintaYTresId}`
        );

        if (!respuestaPublicacion.ok) {
            throw new Error(
                'No se pudo obtener la publicación de X'
            );
        }

        const datosPublicacion =
            await respuestaPublicacion.json();

        const fotos =
            datosPublicacion?.tweet?.media?.photos;

        if (!Array.isArray(fotos) || fotos.length === 0) {
            throw new Error(
                'La publicación no contiene ninguna foto'
            );
        }

        const urlFoto = fotos[0].url;
        const descargaFoto = await fetch(urlFoto);

        if (!descargaFoto.ok) {
            throw new Error(
                'No se pudo descargar la foto'
            );
        }

        const tipoContenido =
            descargaFoto.headers.get('content-type') || '';

        const extension =
            obtenerExtensionFoto(tipoContenido);

        const fotoBuffer = Buffer.from(
            await descargaFoto.arrayBuffer()
        );

        await canal.send({
            files: [
                {
                    attachment: fotoBuffer,
                    name: `foto-2-33-am.${extension}`
                }
            ]
        });

        console.log(
            'Foto de las 2:33 a. m. enviada correctamente'
        );
    } catch (error) {
        console.error(
            'Error al enviar la foto de las 2:33 a. m.:',
            error
        );
    }
}

client.once(Events.ClientReady, bot => {
    console.log(`Tota está online como ${bot.user.tag}`);

    // Mantiene el enlace de las 11:00 a. m.
    cron.schedule(
        '0 11 * * *',
        enviarEnlaceOnceAM,
        {
            timezone: 'America/Santo_Domingo'
        }
    );

    // Envía directamente la foto a las 2:33 a. m.
    cron.schedule(
        '33 2 * * *',
        enviarFotoDosTreintaYTresAM,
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

        // Solo detecta mensajes completos: "67" o "six seven"
        if (frases67.includes(contenido)) {
            const gifElegido = elegirAleatorio(gifs67);

            await enviarArchivo(
                message.channel,
                gifElegido
            );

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
            const gifElegido =
                elegirAleatorio(gifsNoni);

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

            await message.channel.send(
                respuestaAleatoria
            );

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

            await message.channel.send(
                respuestaAleatoria
            );

            return;
        }

        // Envía un archivo aleatorio para "tota" o "totita"
        if (frasesTota.includes(contenido)) {
            const gifElegido =
                elegirAleatorio(gifsTota);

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