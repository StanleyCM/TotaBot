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

// Archivo publicado a las 11:00 a. m.
const archivoOnceAM = {
    ruta: path.join(
        __dirname,
        'img',
        'publicacion-11-am.mp4'
    ),
    nombre: 'publicacion-11-am.mp4'
};

// Publicación cuya foto se enviará a las 2:33 a. m.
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

// Palabras que activan los archivos de Tota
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

// Guarda el último archivo enviado de cada grupo
const ultimosArchivos = new Map();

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

// Envía un archivo directamente desde la carpeta img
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

// Elige un archivo aleatorio sin repetir el anterior
function elegirSinRepetir(lista, grupo) {
    if (lista.length <= 1) {
        return lista[0];
    }

    const ultimoNombre =
        ultimosArchivos.get(grupo);

    const disponibles = lista.filter(
        archivo => archivo.nombre !== ultimoNombre
    );

    const elegido = elegirAleatorio(disponibles);

    ultimosArchivos.set(
        grupo,
        elegido.nombre
    );

    return elegido;
}

// Obtiene el canal de publicaciones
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

// Envía directamente el archivo de las 11:00 a. m.
async function enviarArchivoOnceAM() {
    try {
        const canal = await obtenerCanalPublicacion();

        await enviarArchivo(
            canal,
            archivoOnceAM
        );

        console.log(
            'Archivo de las 11:00 a. m. enviado correctamente'
        );
    } catch (error) {
        console.error(
            'Error al enviar el archivo de las 11:00 a. m.:',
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

// Descarga y adjunta la foto de las 2:33 a. m.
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

        const descargaFoto = await fetch(
            fotos[0].url
        );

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
    console.log(
        `Tota está online como ${bot.user.tag}`
    );

    cron.schedule(
        '0 11 * * *',
        enviarArchivoOnceAM,
        {
            timezone: 'America/Santo_Domingo'
        }
    );

    cron.schedule(
        '33 2 * * *',
        enviarFotoDosTreintaYTresAM,
        {
            timezone: 'America/Santo_Domingo'
        }
    );

    console.log(
        'Archivos programados para las 11:00 a. m. y 2:33 a. m.'
    );
});

client.on(Events.MessageCreate, async message => {
    // Evita responder a otros bots
    if (message.author.bot) return;

    const contenido =
        normalizarMensaje(message.content);

    try {
        // Responde "so"
        if (frasesQue.includes(contenido)) {
            await message.channel.send('so');
            return;
        }

        // Solamente reconoce "67" o "six seven"
        if (frases67.includes(contenido)) {
            const gifElegido = elegirSinRepetir(
                gifs67,
                '67'
            );

            await enviarArchivo(
                message.channel,
                gifElegido
            );

            return;
        }

        // Detecta "hmm", "hmmm", "mm", "mmm", etc.
        const esHmm =
            /^h?m{2,}$/.test(contenido);

        if (esHmm) {
            await enviarArchivo(
                message.channel,
                gifHmm
            );

            return;
        }

        // Detecta "noni" en cualquier parte
        const contieneNoni =
            /\bnoni\b/.test(contenido);

        if (contieneNoni) {
            const gifElegido = elegirSinRepetir(
                gifsNoni,
                'noni'
            );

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

        // Alterna las respuestas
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

        // Envía un archivo diferente para tota o totita
        if (frasesTota.includes(contenido)) {
            const gifElegido = elegirSinRepetir(
                gifsTota,
                'tota'
            );

            await enviarArchivo(
                message.channel,
                gifElegido
            );

            return;
        }

        // Envía el GIF de Steve bailando
        if (
            contenido ===
            'pero pusieron la cancion'
        ) {
            await enviarArchivo(
                message.channel,
                gifCancion
            );

            return;
        }
    } catch (error) {
        console.error(
            'Error al responder:',
            error
        );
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
        console.error(
            'Error al conectar Tota:',
            error
        );
    });