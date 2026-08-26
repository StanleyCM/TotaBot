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

const respuestasHola = [
    'Que onda',
    'Como tan muchacho',
    'Hola muchacho',
    'Hola papi'
];

const respuestasMuchachos = [
    'Como ta muchachito',
    'Como tan muchacho',
    'Como ta mamaguevo',
    'Como ta mamañema'
];

let siguienteRespuesta = 0;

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

const frasesTota = [
    'tota',
    'totita'
];

// Animaciones que Tota enviará aleatoriamente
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

function normalizarMensaje(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replace(/[¿?¡!.,]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

client.once(Events.ClientReady, bot => {
    console.log(`Tota está online como ${bot.user.tag}`);
});

client.on(Events.MessageCreate, async message => {
    if (message.author.bot) return;

    const contenido = normalizarMensaje(message.content);

    try {
        // Responde "so" únicamente cuando el mensaje es "que"
        if (contenido === 'que') {
            await message.channel.send('so');
            return;
        }

        // Reconoce hola y variantes de holi en cualquier parte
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

        // Envía uno de los dos GIFs aleatoriamente
        if (frasesTota.includes(contenido)) {
            const gifElegido =
                gifsTota[
                    Math.floor(
                        Math.random() * gifsTota.length
                    )
                ];

            const descargaGif = await fetch(gifElegido.url);

            if (!descargaGif.ok) {
                throw new Error(
                    'No se pudo descargar la animación'
                );
            }

            const gifBuffer = Buffer.from(
                await descargaGif.arrayBuffer()
            );

            await message.channel.send({
                files: [
                    {
                        attachment: gifBuffer,
                        name: gifElegido.nombre
                    }
                ]
            });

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