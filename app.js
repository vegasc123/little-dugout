(function () {
  // ---- Settings you can edit ----
  var CONTACT_EMAIL = 'lucabaseball15@gmail.com'; // inbox that receives the contact form
  // Lettering styles for the jersey: id, font family, size factor (wider fonts get a smaller factor).
  var FONTS = [['varsity', "'Dugout Varsity'", 0.78], ['slab', "'Alfa Slab One'", 0.92], ['block', "'Bebas Neue'", 1.3], ['speed', "'Racing Sans One'", 1.08]];
  var REELS = [
    'https://www.instagram.com/p/DexU8K7TvC4/',
    'https://www.instagram.com/p/DfDXkkyzGbm/',
    'https://www.instagram.com/p/DfIdUyYztmI/',
    'https://www.instagram.com/p/Dfk0SiETSBl/'
  ];
  var CUT = { jersey: 'img/cut/custom-baseball-jersey-cutout.webp', cap: 'img/cut/custom-baseball-cap-cutout.webp', ball: 'img/cut/custom-engraved-baseball-cutout.webp' };
  var IMG = { jf: 'img/custom-kids-baseball-jersey-front.jpg', jb: 'img/custom-kids-baseball-jersey-back.jpg', ball: 'img/custom-engraved-baseball.jpg' };
  // Real garment sizes. Keep in step with JERSEY_SIZES and TEE_SIZES in lib/catalog.js and with size-guide.html.
  var JERSEY_SIZES = ['YXXS', 'YXS', 'YS', 'YM', 'YL', 'YXL', 'Y2XL'], JERSEY_RANGE = 'YXXS–Y2XL';
  var TEE_SIZES = ['2T', '3T', '4T', '5/6', 'YS', 'YM', 'YL', 'YXL'], TEE_RANGE = '2T–5/6 · YS–YXL'; // short form for the back of the cards
  // 1010 Hats youth 5-panel cap. Same color ids in lib/catalog.js and in the photo file names.
  function capImg(c) { return 'img/custom-kids-baseball-cap-' + c + '.jpg'; }
  var CAT = [
    { id: 'jersey', price: 34.99, img: IMG.jf, back: IMG.jb, sizes: JERSEY_SIZES, logo: [56, 58, 20] },
    { id: 'cap', price: 19.99, img: capImg('black-rope'), back: '', sizes: ['one'], colors: ['black-rope', 'deep-blue'], logo: [48.7, 46, 20] },
    { id: 'ball', price: 14.99, img: IMG.ball, back: '', sizes: ['official'], logo: [50, 62, 16] }
  ];
  var T = {
    en: {
      pickSize: 'Choose a size first.', chooseSize: 'Choose a size', sizeHelp: 'See the size guide', needArt: 'Upload your name and number artwork first.', artFailed: 'We could not upload your artwork, so we did not add this piece to your bag. Your design is still here: please try again, or email us at ' + CONTACT_EMAIL + '.', placeFailed: 'We could not save where you placed the name and numbers, so we did not add this piece to your bag. Please try again.', artMissing: 'One piece in your bag is missing its artwork. Remove it and design it again so we receive your file.', subSending: 'Signing you up…', subBad: 'Check that email address and try again.', subErr: 'We could not sign you up. Please try again in a moment.', bagPolicy: 'Returns and shipping policy',
      bar: 'Design your own · Made to order', navAria: 'Sections', navProducts: 'Custom', navDesign: 'Design', navContact: 'Contact',
      bag: 'Bag', yourBag: 'Your bag', bagEmpty: 'Nothing in your bag yet.', subtotal: 'Subtotal', checkoutSoon: "Shipping is added at checkout (US only). Shipping outside the US? Contact us.", checkout: 'Checkout', checkoutGo: 'Taking you to secure payment…', checkoutErr: "We could not start the payment. Please try again or contact us.", checkoutOff: "Online payment is not available yet. Please contact us to order.", paidMsg: "Thank you! Your order is in. Stripe will email you the receipt.", cancelMsg: 'Payment cancelled. Your bag is still here.', customNote: "Custom pieces: your card is authorized now and charged only after we confirm your design.", addTee: 'Add to bag', buyNow: 'Buy now', designH1: 'Design your own', metaTitleD: 'Design a Custom Kids Baseball Jersey, Cap or Baseball | Little Dugout', metaDescD: 'Design your own kids baseball jersey, baseball cap or engraved baseball: add a name, number and logo, preview it and order. Made to order.', designIntro: 'Pick a piece, make it yours and add it to your bag.', backHome: 'Back to the shop', teeSizeLbl: 'Size', teeAdded: 'Added to your bag: ', bagClear: 'Empty bag', remove: 'Remove', less: 'One less', more1: 'One more',
      videoPh: '[Video: kids playing in the gear · goes here, muted]', metaTitle: 'Custom Kids Baseball Jerseys, Caps & Tees | Little Dugout', metaDesc: "Custom baseball jerseys, caps and engraved baseballs for toddlers and kids: add a name, number and logo. Plus ready-to-wear baseball tees. Made to order.", altP: { jersey: 'custom kids baseball jersey with name and number', cap: 'custom kids baseball cap with your logo', ball: 'custom engraved baseball' }, altTee: 'kids baseball t-shirt', faqEyebrow: 'Good to know', faqTitle: 'Custom kids baseball gear: your questions', faq: [["Can I order a custom baseball jersey for a toddler?", "Our jerseys start at Youth XXS, made for a 22 to 24 inch chest, so check the size guide for the smallest kids. Our baseball tees start at 2T."], ["Can I put my own logo on a kids baseball jersey or cap?", "Yes. Upload your logo, place it on the jersey or cap and preview it before you order. Jerseys also take a name and number, and baseballs can be engraved."], ["Do you make team and league uniforms?", "Team and bulk orders are welcome. Contact us with your team name, colors and sizes and we will help you put the order together."], ["When is my card charged for a custom piece?", "Your card is authorized when you order and charged only after we confirm your design with you."], ["Where do you ship?", "We ship within the United States. Shipping is added at checkout. If you are outside the US, contact us."], ["What are the baseball tees?", "The Mini Baller series is a set of six ready-to-wear kids baseball tees drawn by us, in toddler and youth sizes and several colors. No design needed."]], eyebrow: 'Baseball for kids', headline: 'A jersey, a cap and a ball. You design them.', startDesign: 'Start designing',
      cardsTitle: 'Design your own', cardsKicker: 'Three pieces you make yours: name, number and logo. Tap a card to flip it.', roomTitle: 'The showroom', roomKicker: 'Walk the rack. Open a piece to see its player card.', seeCard: 'See the card', prevPiece: 'Previous piece', nextPiece: 'Next piece', closeCard: 'Close card', pieceOf: function (i, n) { return 'Piece ' + i + ' of ' + n; }, flip: 'Flip card', from: 'From', scouting: 'Scouting report', stPrice: 'Price', stSizes: 'Sizes', stCustom: 'Custom', stMade: 'Made', madeTo: 'To order, one by one', series: 'Little Dugout · 2026 Series', customEyebrow: 'Custom shop', bridgeEyebrow: 'Made your way', bridgeTitle: 'Looking for something special for a loved one, or a bigger order?', bridgeText: 'Make it yours. Add a name, a number and your own logo to a jersey, a cap or a baseball. Team and bulk orders are welcome.', bridgeCta: 'See the custom pieces', navTees: 'Tees', teeLink: 'See the colors', teeEyebrow: 'Ready to wear', teeTitle: 'The Mini Baller series', teeKicker: 'Six tees drawn by us. No design needed: pick your favorite, your color and your size. Tap a card to flip it.', batting: 'Batting order', teeStyle: 'Style', teeStyleVal: 'Ready to wear, ready to play', teeSeries: 'Little Dugout · Mini Baller Series', comingSoon: 'Coming soon', mockSoon: 'Photo coming soon', teeAria: 'Tee',
      roles: { jersey: 'Leadoff', cap: 'Cleanup', ball: 'Closer' }, customs: { jersey: 'Name, number and logo', cap: 'Your logo', ball: 'Engraved text or artwork' },
      threePieces: 'Three pieces', designLink: 'Design it', design: 'Design', product: 'Product',
      nameLabel: 'Name · back, up to 12 letters', numberLabel: 'Number · front and back', engraveLabel: 'Engraved text · up to 16 letters',
      logoLabel: 'Your logo or artwork · PNG files', pieces: 'Uploaded files', fileWord: 'File ', maxFiles: 'You can add up to 6 files per piece.', ownHint: 'Upload your name and number as PNG files below, then drag each one into place.', logoNote: 'PNG with a transparent background, at least 1000 px on the long side, up to 10 MB.', dragHint: 'Drag each file on the piece to place it anywhere. Pick a file to resize or remove it.',
      textTools: 'Placement and size · name and numbers', textHint: 'Drag the name or a number on the jersey to move it. Pick one to change its size. Everything stays inside the dashed print area, away from the collar, buttons and sleeves.', tNumFront: 'Front number', tName: 'Name', tNumBack: 'Back number', textSize: 'Size of this text', saving: 'Saving your design…', designWord: 'Design ', textReset: 'Reset placement', customPlace: 'custom placement',
      logoSide: 'Side', logoSize: 'Size of this file', logoRemove: 'Remove this file', size: 'Size', addTo: 'Add to bag', added: 'Added: ',
      front: 'Front', back: 'Back', rotate: 'Rotate', previewNote: 'On-screen preview; final artwork is reviewed before production.',
      frontView: ', front view', backView: 'Back of the jersey', yourLogo: 'Your logo',
      notPng: 'That file is not a PNG. Upload your logo as a PNG with a transparent background.', tooBig: 'That file is over 10 MB. Upload a lighter version.', unreadable: 'We could not read that file. Try another PNG.',
      logoSmall: function (w, h) { return 'Your logo is ' + w + ' × ' + h + ' px. It shows on screen, but we need at least 1000 px to produce it well.'; },
      logoOk: function (w, h) { return 'Logo ready: ' + w + ' × ' + h + ' px.'; },
      stEyebrow: 'Our story', stTitle: 'Meet Luca', spPh: 'Family photo',
      stP1: "We are the Vegas Rangel family: Carlos, Isabella, Alejandro and Luca. Luca is our youngest, and his story started with a fight. When he was born he went through some incredibly hard moments, and he overcame every one of them. He became the warrior he is today.",
      stP2: "Luca adores baseball, and he plays it very well. He is three, has been hitting since he could walk, and takes swings off a pitching machine at around 30 mph. In September 2026 we opened @lucabaseball15 to share his progress. His videos took off, with reels past two million views, and Little Dugout grew out of that, as gear for kids who live baseball.",
      stF1b: '3', stF1: 'Years old', stF2b: '30 mph', stF2: 'Machine pitches he hits', stF3b: '2M+', stF3: 'Views on his reels',
      stP3: "This page is also for you, if you are a parent who sees something special in your child's sport: a talent, a hunger, a dream. Kids like that deserve a family that backs them all the way, with time, patience and belief. That is what we are trying to do for Luca, and we want to cheer you on while you do it for yours.",
      stSign: "The Vegas Rangel family",
      igEyebrow: '@lucabaseball15', igTitle: 'Luca on Instagram', igText: 'The little slugger behind the shop. His videos have millions of views.', igFollow: 'Follow @lucabaseball15 on Instagram', igView: 'View on Instagram',
      contactEyebrow: 'Teams & leagues', contactTitle: 'Got a team? We can outfit the whole league.', contactText: "Uniforms, caps, tees and warm-ups for teams, leagues and tournaments, all with your names, numbers and logos. Tell us what you need and we will send you a quote.", ctB1: 'Full-team uniforms and jerseys', ctB2: 'Caps, tees and warm-ups', ctB3: 'Names, numbers and your club logo', ctArrow: 'Request a quote',
      cName: 'Your name', cEmail: 'Your email', cAbout: 'What is it about?', cMsg: 'Tell us what you need', cSend: 'Send request',
      aboutOpts: ['A custom design', 'A team or bulk order', 'A question about a product', 'Something else'],
      cOpening: 'Opening your email app to send the request…', cSoon: 'Thanks! This inbox is still being set up. For now, message us on Instagram @lucabaseball15.',
      newsLabel: 'Be the first to know', subscribe: 'Subscribe', subscribed: 'Done. We will let you know about new drops.',
      shop: 'Shop', helpNav: 'Help', more: 'More', sizeGuide: 'Size guide', shipping: 'Shipping', returns: 'Returns', terms: 'Terms', privacy: 'Privacy',
      legal: '© 2026 Little Dugout · Baseball for kids, made to order.', poweredBy: 'Powered by', langBtn: 'Español', langAria: 'Cambiar a español',
      lettering: 'Lettering style', fonts: { varsity: 'Varsity', slab: 'Slab', block: 'Block', speed: 'Speed', own: 'My own artwork' }, noName: 'No name', engraved: 'Engraved: ', withFiles: function (n) { return n === 1 ? 'with 1 uploaded file' : 'with ' + n + ' uploaded files'; }, sizeWord: 'Size ',
      sizes: { '2T': '2T', '3T': '3T', '4T': '4T', '5/6': '5/6', 'YXXS': 'YXXS', 'YXS': 'YXS', 'YS': 'YS', 'YM': 'YM', 'YL': 'YL', 'YXL': 'YXL', 'Y2XL': 'Y2XL', one: 'One size (ages 4–8)', official: 'Official' }, sides: { front: 'front', back: 'back' },
      tees: {
        miniballer: { name: 'Mini Baller', role: 'Leadoff', desc: 'The one that gives the series its name. Cap-sized attitude, big-league lettering.' },
        batter: { name: 'The Slugger', role: 'Second', desc: 'Bat on the shoulder and a fierce stare. Ready for the pitch.' },
        leaning: { name: 'Leaning In', role: 'Third', desc: 'Leaning on the bat at home plate. Cool as it gets.' },
        dirtdog: { name: 'Dirt Dog', role: 'Fourth', desc: 'Dirt on the uniform and a grin: he played hard.' },
        rookie: { name: 'The Rookie', role: 'Fifth', desc: 'Wide-eyed and ready for his first game.' },
        dugout: { name: 'Little Dugout', role: 'Sixth', desc: 'Our golden bat in full swing. The signature of the shop.' }
      },
      colorsLbl: 'Color', stColors: 'Colors', colorNames: { 'heather': 'Heather gray', 'sunset': 'Sunset orange', 'butter': 'Butter yellow', 'sage': 'Sage green', 'saltwater': 'Saltwater', 'light-blue': 'Light blue', 'vintage-indigo': 'Vintage indigo', 'granite-heather': 'Granite heather', 'navy': 'Navy', 'vintage-smoke': 'Vintage smoke', 'black-rope': 'Black with white rope', 'deep-blue': 'Blue' },
      p: {
        jersey: { name: 'Baseball jersey', short: 'Jersey', desc: 'Two-button, navy with white collar and side panels. Name, number and your logo.', help: 'Type the name for the back, change the front and back number, and add your logo.' },
        cap: { name: 'Baseball cap', short: 'Cap', desc: 'Smooth one-piece front with no center seam, so your logo stays whole. Perforated sides and an adjustable snap.', help: 'Upload your logo and place it on the front of the cap.' },
        ball: { name: 'Engraved baseball', short: 'Ball', desc: 'A baseball engraved with a name or your own design.', help: 'Type the name to engrave, or upload your own design.' }
      }
    },
    es: {
      pickSize: 'Elige primero una talla.', chooseSize: 'Elige una talla', sizeHelp: 'Ver la guía de tallas', needArt: 'Sube primero el arte de tu nombre y número.', artFailed: 'No pudimos subir tu arte, así que no agregamos esta pieza a la bolsa. Tu diseño sigue aquí: inténtalo de nuevo o escríbenos a ' + CONTACT_EMAIL + '.', placeFailed: 'No pudimos guardar la posición del nombre y los números, así que no agregamos esta pieza a la bolsa. Inténtalo de nuevo.', artMissing: 'A una pieza de tu bolsa le falta su arte. Quítala y diséñala otra vez para que recibamos tu archivo.', subSending: 'Suscribiéndote…', subBad: 'Revisa ese correo e inténtalo de nuevo.', subErr: 'No pudimos suscribirte. Inténtalo de nuevo en un momento.', bagPolicy: 'Política de devoluciones y envíos',
      bar: 'Diseña la tuya · Hecho a pedido', navAria: 'Secciones', navProducts: 'A medida', navDesign: 'Diseñar', navContact: 'Contacto',
      bag: 'Bolsa', yourBag: 'Tu bolsa', bagEmpty: 'Todavía no has agregado nada.', subtotal: 'Subtotal', checkoutSoon: "El envío se agrega al pagar (solo Estados Unidos). ¿Envío fuera de EE. UU.? Contáctanos.", checkout: 'Pagar', checkoutGo: 'Te llevamos al pago seguro…', checkoutErr: "No pudimos iniciar el pago. Inténtalo de nuevo o contáctanos.", checkoutOff: "El pago en línea todavía no está disponible. Contáctanos para pedir.", paidMsg: "¡Gracias! Tu pedido está en camino. Stripe te enviará el recibo por correo.", cancelMsg: 'Pago cancelado. Tu bolsa sigue aquí.', customNote: "Piezas personalizadas: tu tarjeta se autoriza ahora y se cobra solo cuando confirmemos tu diseño.", addTee: 'Agregar a la bolsa', buyNow: 'Comprar ya', designH1: 'Diseña la tuya', metaTitleD: 'Diseña un jersey, gorra o pelota de béisbol para niños | Little Dugout', metaDescD: 'Diseña tu propio jersey de béisbol, gorra de béisbol o pelota grabada para niños: añade nombre, número y logo, míralo y pídelo. Hecho a pedido.', designIntro: 'Elige una pieza, hazla tuya y agrégala a tu bolsa.', backHome: 'Volver a la tienda', teeSizeLbl: 'Talla', teeAdded: 'Agregado a tu bolsa: ', bagClear: 'Vaciar bolsa', remove: 'Quitar', less: 'Uno menos', more1: 'Uno más',
      videoPh: '[Video: niños jugando con las piezas · va aquí, sin sonido]', metaTitle: 'Jerseys, gorras y camisetas de béisbol para niños | Little Dugout', metaDesc: 'Jerseys, gorras y pelotas de béisbol personalizados para niños y toddlers: añade nombre, número y logo. También camisetas de béisbol listas para usar. Hecho a pedido.', altP: { jersey: 'jersey de béisbol personalizado para niños con nombre y número', cap: 'gorra de béisbol para niños con tu logo', ball: 'pelota de béisbol grabada a medida' }, altTee: 'camiseta de béisbol para niños', faqEyebrow: 'Bueno saber', faqTitle: 'Ropa de béisbol personalizada para niños: tus preguntas', faq: [["¿Puedo pedir un jersey de béisbol personalizado para un bebé o niño pequeño (toddler)?", "Nuestros jerseys empiezan en Youth XXS, para un pecho de 22 a 24 pulgadas, así que mira la guía de tallas si es muy pequeño. Las camisetas de béisbol empiezan en 2T."], ["¿Puedo poner mi logo en un jersey o gorra de béisbol para niños?", "Sí. Sube tu logo, colócalo en el jersey o la gorra y míralo antes de pedir. Los jerseys también llevan nombre y número, y las pelotas se pueden grabar."], ["¿Hacen uniformes para equipos y ligas?", "Los pedidos de equipos y al por mayor son bienvenidos. Escríbenos con el nombre del equipo, los colores y las tallas y te ayudamos a armar el pedido."], ["¿Cuándo se cobra mi tarjeta en una pieza personalizada?", "Tu tarjeta se autoriza al pedir y se cobra solo después de que confirmemos tu diseño contigo."], ["¿A dónde envían?", "Enviamos dentro de Estados Unidos. El envío se añade al pagar. Si estás fuera de EE. UU., contáctanos."], ["¿Qué son las camisetas de béisbol?", "La serie Mini Baller son seis camisetas de béisbol para niños listas para usar, dibujadas por nosotros, en tallas toddler y youth y varios colores. No necesitas diseñar nada."]], eyebrow: 'Béisbol para niños', headline: 'Un jersey, una gorra y una pelota. Tú los diseñas.', startDesign: 'Empezar a diseñar',
      cardsTitle: 'Diseña la tuya', cardsKicker: 'Tres piezas que haces tuyas: nombre, número y logo. Toca una tarjeta para darle vuelta.', roomTitle: 'El showroom', roomKicker: 'Recorre el perchero. Abre una pieza para ver su tarjeta de jugador.', seeCard: 'Ver la tarjeta', prevPiece: 'Pieza anterior', nextPiece: 'Pieza siguiente', closeCard: 'Cerrar tarjeta', pieceOf: function (i, n) { return 'Pieza ' + i + ' de ' + n; }, flip: 'Voltear tarjeta', from: 'Desde', scouting: 'Reporte del scout', stPrice: 'Precio', stSizes: 'Tallas', stCustom: 'Personaliza', stMade: 'Hecho', madeTo: 'A pedido, uno por uno', series: 'Little Dugout · Serie 2026', customEyebrow: 'Taller a medida', bridgeEyebrow: 'A tu manera', bridgeTitle: '¿Buscas un detalle para un ser querido o tienes un pedido más grande?', bridgeText: 'Hazlo tuyo. Ponle nombre, número y tu propio logo a una jersey, una gorra o una bola. Los pedidos de equipos y al por mayor son bienvenidos.', bridgeCta: 'Ver las piezas a medida', navTees: 'Camisetas', teeLink: 'Ver los colores', teeEyebrow: 'Listas para usar', teeTitle: 'La serie Mini Baller', teeKicker: 'Seis camisetas dibujadas por nosotros. No hay que diseñar nada: elige tu favorita, tu color y tu talla. Toca una tarjeta para darle vuelta.', batting: 'Orden al bate', teeStyle: 'Estilo', teeStyleVal: 'Lista para usar, lista para jugar', teeSeries: 'Little Dugout · Serie Mini Baller', comingSoon: 'Próximamente', mockSoon: 'Foto próximamente', teeAria: 'Camiseta',
      roles: { jersey: 'Primer bate', cap: 'Cuarto bate', ball: 'Cerrador' }, customs: { jersey: 'Nombre, número y logo', cap: 'Tu logo', ball: 'Texto grabado o diseño' },
      threePieces: 'Tres piezas', designLink: 'Diseñar', design: 'Diseñar', product: 'Producto',
      nameLabel: 'Nombre · espalda, hasta 12 letras', numberLabel: 'Número · frente y espalda', engraveLabel: 'Texto grabado · hasta 16 letras',
      logoLabel: 'Tu logo o diseño · archivos PNG', pieces: 'Archivos subidos', fileWord: 'Archivo ', maxFiles: 'Puedes agregar hasta 6 archivos por pieza.', ownHint: 'Sube tu nombre y tu número como archivos PNG aquí abajo y arrastra cada uno a su lugar.', logoNote: 'PNG con fondo transparente, mínimo 1000 px por lado, hasta 10 MB.', dragHint: 'Arrastra cada archivo sobre la pieza para ponerlo donde quieras. Elige un archivo para cambiar su tamaño o quitarlo.',
      textTools: 'Posición y tamaño · nombre y números', textHint: 'Arrastra el nombre o un número sobre el jersey para moverlo. Elige uno para cambiar su tamaño. Todo se queda dentro del área de impresión punteada, lejos del cuello, los botones y las mangas.', tNumFront: 'Número del frente', tName: 'Nombre', tNumBack: 'Número de la espalda', textSize: 'Tamaño de este texto', saving: 'Guardando tu diseño…', designWord: 'Diseño ', textReset: 'Restablecer posición', customPlace: 'posición personalizada',
      logoSide: 'Lado', logoSize: 'Tamaño de este archivo', logoRemove: 'Quitar este archivo', size: 'Talla', addTo: 'Agregar a la bolsa', added: 'Agregado: ',
      front: 'Frente', back: 'Espalda', rotate: 'Girar', previewNote: 'Vista previa de pantalla; el arte final se revisa antes de producir.',
      frontView: ', vista de frente', backView: 'Espalda del jersey', yourLogo: 'Tu logo',
      notPng: 'Ese archivo no es PNG. Sube tu logo en PNG con fondo transparente.', tooBig: 'El archivo pesa más de 10 MB. Sube una versión más liviana.', unreadable: 'No pudimos leer ese archivo. Prueba con otro PNG.',
      logoSmall: function (w, h) { return 'Tu logo mide ' + w + ' × ' + h + ' px. Se ve en pantalla, pero para producir bien necesitamos al menos 1000 px.'; },
      logoOk: function (w, h) { return 'Logo listo: ' + w + ' × ' + h + ' px.'; },
      stEyebrow: 'Nuestra historia', stTitle: 'Conoce a Luca', spPh: 'Foto familiar',
      stP1: "Somos la familia Vegas Rangel: Carlos, Isabella, Alejandro y Luca. Luca es el menor, y su historia empezó con una lucha. Cuando nació pasó por momentos muy difíciles y los superó todos. Se convirtió en el guerrero que es hoy.",
      stP2: "Luca adora el béisbol y lo juega muy bien. Tiene tres años, le pega a la pelota desde que aprendió a caminar y batea lanzamientos de una máquina a unas 30 mph. En septiembre de 2026 abrimos @lucabaseball15 para compartir su progreso. Sus videos despegaron, con reels de más de dos millones de vistas, y de ahí nació Little Dugout, ropa y equipo para niños que viven el béisbol.",
      stF1b: '3', stF1: 'Años de edad', stF2b: '30 mph', stF2: 'Lanzamientos de máquina que batea', stF3b: '2M+', stF3: 'Vistas en sus reels',
      stP3: "Esta página también es para ti, si eres papá o mamá y ves algo especial en el deporte de tu hijo: un talento, unas ganas, un sueño. Los niños así merecen una familia que los apoye a todo dar, con tiempo, paciencia y fe. Eso es lo que intentamos hacer por Luca, y queremos animarte mientras lo haces por el tuyo.",
      stSign: "La familia Vegas Rangel",
      igEyebrow: '@lucabaseball15', igTitle: 'Luca en Instagram', igText: 'El pequeño bateador detrás de la tienda. Sus videos suman millones de vistas.', igFollow: 'Seguir a @lucabaseball15 en Instagram', igView: 'Ver en Instagram',
      contactEyebrow: 'Equipos y ligas', contactTitle: '¿Tienes un equipo? Vestimos a toda la liga.', contactText: "Uniformes, gorras, camisetas y ropa de calentamiento para equipos, ligas y torneos, con sus nombres, números y logos. Cuéntanos qué necesitas y te enviamos una cotización.", ctB1: 'Uniformes completos para todo el equipo', ctB2: 'Gorras, camisetas y ropa de calentamiento', ctB3: 'Nombres, números y el logo de tu club', ctArrow: 'Pide tu cotización',
      cName: 'Tu nombre', cEmail: 'Tu correo', cAbout: '¿De qué se trata?', cMsg: 'Cuéntanos qué necesitas', cSend: 'Enviar solicitud',
      aboutOpts: ['Un diseño a medida', 'Un pedido para equipo o por cantidad', 'Una pregunta sobre un producto', 'Otra cosa'],
      cOpening: 'Abriendo tu aplicación de correo para enviar la solicitud…', cSoon: '¡Gracias! Este buzón todavía se está configurando. Por ahora, escríbenos por Instagram a @lucabaseball15.',
      newsLabel: 'Entérate primero', subscribe: 'Suscribirme', subscribed: 'Listo. Te avisaremos de los lanzamientos.',
      shop: 'Tienda', helpNav: 'Ayuda', more: 'Más', sizeGuide: 'Guía de tallas', shipping: 'Envíos', returns: 'Devoluciones', terms: 'Términos', privacy: 'Privacidad',
      legal: '© 2026 Little Dugout · Béisbol para niños, hecho a pedido.', poweredBy: 'Producido por', langBtn: 'English', langAria: 'Switch to English',
      lettering: 'Estilo de letra', fonts: { varsity: 'Varsity', slab: 'Slab', block: 'Bloque', speed: 'Veloz', own: 'Mi propio arte' }, noName: 'Sin nombre', engraved: 'Grabado: ', withFiles: function (n) { return n === 1 ? 'con 1 archivo subido' : 'con ' + n + ' archivos subidos'; }, sizeWord: 'Talla ',
      sizes: { '2T': '2T', '3T': '3T', '4T': '4T', '5/6': '5/6', 'YXXS': 'YXXS', 'YXS': 'YXS', 'YS': 'YS', 'YM': 'YM', 'YL': 'YL', 'YXL': 'YXL', 'Y2XL': 'Y2XL', one: 'Única (4 a 8 años)', official: 'Oficial' }, sides: { front: 'frente', back: 'espalda' },
      tees: {
        miniballer: { name: 'Mini Baller', role: 'Primero', desc: 'La que le da nombre a la serie. Actitud de grandes ligas en tamaño mini.' },
        batter: { name: 'El Bateador', role: 'Segundo', desc: 'Con el bate al hombro y la mirada fija. Listo para el lanzamiento.' },
        leaning: { name: 'Apoyado', role: 'Tercero', desc: 'Apoyado en el bate sobre el plato. Muy tranquilo.' },
        dirtdog: { name: 'Sucio', role: 'Cuarto', desc: 'Uniforme con tierra y una sonrisa: jugó con todo.' },
        rookie: { name: 'El Novato', role: 'Quinto', desc: 'Con los ojos bien abiertos para su primer juego.' },
        dugout: { name: 'Little Dugout', role: 'Sexto', desc: 'Nuestro bate dorado en pleno swing. La firma de la tienda.' }
      },
      colorsLbl: 'Color', stColors: 'Colores', colorNames: { 'heather': 'Gris jaspeado', 'sunset': 'Naranja atardecer', 'butter': 'Amarillo mantequilla', 'sage': 'Verde salvia', 'saltwater': 'Verde agua', 'light-blue': 'Azul claro', 'vintage-indigo': 'Azul índigo', 'granite-heather': 'Gris granito', 'navy': 'Azul marino', 'vintage-smoke': 'Negro humo', 'black-rope': 'Negra con cordón blanco', 'deep-blue': 'Azul' },
      p: {
        jersey: { name: 'Jersey de béisbol', short: 'Jersey', desc: 'Dos botones, marino con cuello y costados blancos. Nombre, número y tu logo.', help: 'Escribe el nombre de la espalda, cambia el número del frente y la espalda, y súmale tu logo.' },
        cap: { name: 'Gorra de béisbol', short: 'Gorra', desc: 'Frente liso de una sola pieza, sin costura en el medio, para que tu logo se vea completo. Lados perforados y broche ajustable.', help: 'Sube tu logo y colócalo en el frente de la gorra.' },
        ball: { name: 'Pelota grabada', short: 'Pelota', desc: 'Pelota de béisbol con un nombre o tu diseño grabado.', help: 'Escribe el nombre que quieres grabar o sube tu propio diseño.' }
      }
    }
  };
  function load(key, fallback) { try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  var lang = load('ld-lang', 'en') === 'es' ? 'es' : 'en';
  var L = function () { return T[lang]; };
  var st = { prod: 'jersey', font: 'varsity', nombre: 'LUCA', numero: '15', texto: 'Luca', size: {}, color: {}, angle: 0, logos: {}, sel: {}, cart: load('ld-cart', []) };
  if (!Array.isArray(st.cart)) st.cart = [];
  var PAGE = document.body.getAttribute('data-page') || 'home';
  var HAS_HOME = !!document.getElementById('track'), HAS_DESIGN = !!document.getElementById('stage');
  var STUBS = {};
  // Elements that live on only one page resolve to a detached stand-in, so the shared code never throws.
  var $ = function (id) { return document.getElementById(id) || STUBS[id] || (STUBS[id] = document.createElement('div')); };
  (function () { var v = document.getElementById('heroVid'); if (v && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); } })();
  var cur = function () { return CAT.filter(function (p) { return p.id === st.prod; })[0]; };
  var MAX_FILES = 6;
  var arts = function () { return st.logos[st.prod] || (st.logos[st.prod] = []); };
  var sel = function () { var a = arts(); return a[Math.min(st.sel[st.prod] || 0, a.length - 1)]; };
  var money = function (n) { return '$' + n.toFixed(2); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function chip(label, pressed, fn) {
    var b = el('button', 'chip', label); b.type = 'button';
    b.setAttribute('aria-pressed', pressed ? 'true' : 'false'); b.addEventListener('click', fn); return b;
  }
  function fill(node, kids) { node.textContent = ''; kids.forEach(function (n) { node.appendChild(n); }); }

  function applyLang() {
    document.documentElement.lang = lang;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = L()[nodes[i].getAttribute('data-i18n')];
    var ar = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < ar.length; j++) ar[j].setAttribute('aria-label', L()[ar[j].getAttribute('data-i18n-aria')]);
    $('langBtn').textContent = L().langBtn; $('langBtn').setAttribute('aria-label', L().langAria);
    var mt = PAGE === 'design' ? L().metaTitleD : L().metaTitle, mdsc = PAGE === 'design' ? L().metaDescD : L().metaDesc;
    if (PAGE === 'policy') { mt = document.body.getAttribute('data-title-' + lang); mdsc = document.body.getAttribute('data-desc-' + lang); }
    var blocks = document.querySelectorAll('[data-lang]');
    for (var k = 0; k < blocks.length; k++) blocks[k].hidden = blocks[k].getAttribute('data-lang') !== lang;
    document.title = mt; var md = document.querySelector('meta[name=description]'); if (md) md.setAttribute('content', mdsc);
    fill($('faqList'), L().faq.map(function (r) { var d = el('details'); d.appendChild(el('summary', '', r[0])); d.appendChild(el('p', '', r[1])); return d; }));
    var sel = $('cAbout');
    if (sel.options) { var keep = sel.options.length ? sel.selectedIndex : 1; fill(sel, L().aboutOpts.map(function (o) { return el('option', '', o); })); sel.selectedIndex = Math.max(keep, 0); }
    if (HAS_HOME) renderGrid(); if (HAS_DESIGN) render(); renderBag(); renderReelsLinks();
  }
  $('langBtn').addEventListener('click', function () { lang = lang === 'en' ? 'es' : 'en'; save('ld-lang', lang); applyLang(); });

  // Row of color buttons with the name of the chosen one below. onPick gets the color id.
  function swatches(colors, cur, onPick) {
    var Lx = L(), sw = el('div', 'sw'), name = el('span', 'sw-l', Lx.colorNames[cur]);
    sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', Lx.colorsLbl);
    colors.forEach(function (c) {
      var bt = el('button', 'sw-b'); bt.type = 'button'; bt.style.background = HEX[c]; bt.title = Lx.colorNames[c]; bt.setAttribute('aria-label', Lx.colorNames[c]); bt.setAttribute('aria-pressed', c === cur ? 'true' : 'false');
      bt.addEventListener('click', function () { name.textContent = Lx.colorNames[c]; Array.prototype.forEach.call(sw.querySelectorAll('.sw-b'), function (x) { x.setAttribute('aria-pressed', x === bt ? 'true' : 'false'); }); onPick(c); });
      sw.appendChild(bt);
    });
    sw.appendChild(name); return sw;
  }
  function colorOf(p) { return p.colors ? (st.color[p.id] || p.colors[0]) : ''; }
  function photoOf(p) { return p.colors ? capImg(colorOf(p)) : p.img; }

  var CARD_NO = { jersey: '15', cap: '02', ball: '03' };
  function makeCard(p) {
    {
      var tx = L().p[p.id], Lx = L();
      var a = el('article', 'pcard'), pc = el('div', 'pc'), inn = el('div', 'pc-in');
      pc.setAttribute('role', 'button'); pc.tabIndex = 0; pc.setAttribute('aria-label', Lx.flip + ': ' + tx.name); pc.setAttribute('aria-pressed', 'false');
      // front
      var f = el('div', 'pc-f front'), fr = el('div', 'pc-frame'), ph = el('div', 'pc-photo'), im = el('img');
      im.src = p.id === 'ball' ? CUT.ball : photoOf(p); if (p.id === 'ball') ph.className += ' fit'; im.alt = tx.name + ' — ' + Lx.altP[p.id]; im.draggable = false; ph.appendChild(im);
      var team = el('div', 'pc-team', tx.short), no = el('div', 'pc-no', 'No.'); no.appendChild(el('b', '', CARD_NO[p.id]));
      var plate = el('div', 'pc-plate'); plate.appendChild(el('small', '', Lx.roles[p.id])); plate.appendChild(el('strong', '', tx.name));
      var seal = el('div', 'pc-seal'); seal.appendChild(el('span', '', Lx.from)); seal.appendChild(el('b', '', money(p.price)));
      fr.appendChild(ph); fr.appendChild(team); fr.appendChild(no); fr.appendChild(plate); fr.appendChild(seal); f.appendChild(fr);
      // back
      var b = el('div', 'pc-f back'), bk = el('div', 'pc-back'), hd = el('header');
      hd.appendChild(el('b', '', tx.name)); hd.appendChild(el('span', '', '#' + CARD_NO[p.id])); bk.appendChild(hd);
      bk.appendChild(el('h4', '', Lx.scouting)); bk.appendChild(el('p', '', tx.desc));
      var tb = el('table'), rows = [[Lx.stPrice, money(p.price)], [Lx.stSizes, p.sizes === JERSEY_SIZES ? JERSEY_RANGE : p.sizes.map(function (z) { return Lx.sizes[z]; }).join(' · ')], [Lx.stCustom, Lx.customs[p.id]], [Lx.stMade, Lx.madeTo]];
      if (p.colors) rows.splice(1, 0, [Lx.stColors, p.colors.map(function (c) { return Lx.colorNames[c]; }).join(' · ')]);
      rows.forEach(function (r) { var tr = el('tr'); tr.appendChild(el('th', '', r[0])); tr.appendChild(el('td', '', r[1])); tb.appendChild(tr); });
      bk.appendChild(tb); bk.appendChild(el('footer', '', Lx.series)); b.appendChild(bk);
      inn.appendChild(f); inn.appendChild(b); pc.appendChild(inn);
      var toggle = function () { var on = a.classList.toggle('flip'); pc.setAttribute('aria-pressed', on ? 'true' : 'false'); };
      pc.addEventListener('click', toggle);
      pc.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      // actions under the card
      var act = el('div', 'pc-actions'), go = el('a', 'cta', Lx.designLink + ' · ' + money(p.price));
      go.href = '/disenar?p=' + p.id + (p.colors ? '&c=' + colorOf(p) : '');
      var fl = el('button', 'linkbtn caps u', Lx.flip); fl.type = 'button'; fl.addEventListener('click', toggle);
      act.appendChild(go); act.appendChild(fl);
      a.appendChild(pc);
      if (p.colors) a.appendChild(swatches(p.colors, colorOf(p), function (c) { st.color[p.id] = c; im.src = capImg(c); go.href = '/disenar?p=' + p.id + '&c=' + c; }));
      a.appendChild(act); return a;
    }
  }

  // ---- Ready-to-wear tees (Mini Baller series) ----
  // Drop the mockup of each tee in img/tees/ using the file name below (webp, jpg or png) and it shows up on its card.
  // Real garment colors, sold in both Rabbit Skins 3321 and LAT 6101. Same ids in lib/catalog.js and in the file names of img/tees/.
  var ALLC = ['heather', 'sunset', 'butter', 'sage', 'saltwater', 'light-blue', 'vintage-indigo', 'granite-heather', 'navy', 'vintage-smoke'];
  var LIGHTC = ['heather', 'sunset', 'butter', 'sage', 'saltwater', 'light-blue'];
  var HEX = { 'heather': '#adadae', 'sunset': '#f39c73', 'butter': '#fee894', 'sage': '#b5c6a6', 'saltwater': '#91d0c5', 'light-blue': '#bac9e7', 'vintage-indigo': '#647b99', 'granite-heather': '#8f8b90', 'navy': '#23263d', 'vintage-smoke': '#3c3a3a', 'black-rope': '#141414', 'deep-blue': '#4b719d' };
  var TEES = [
    { id: 'miniballer', file: 'mini-baller', price: 24.99, colors: LIGHTC },
    { id: 'batter', file: 'the-slugger', price: 24.99, colors: ALLC },
    { id: 'leaning', file: 'leaning-in', price: 24.99, colors: ALLC },
    { id: 'dirtdog', file: 'dirt-dog', price: 24.99, colors: ALLC },
    { id: 'rookie', file: 'the-rookie', price: 24.99, colors: ALLC },
    { id: 'dugout', file: 'little-dugout', price: 24.99, colors: ALLC }
  ];
  function teeCut(p) { return 'img/cut/kids-baseball-tee-' + p.file + '-cutout.webp'; }
  function teeImg(p, c) { return 'img/tees/kids-baseball-tee-' + p.file + '-' + c + '.webp'; }
  var TEE_SVG = '<svg viewBox="0 0 120 110" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" aria-hidden="true"><path d="M42 8 8 28l12 24 14-7v57h52V45l14 7 12-24L78 8c-3 9-10 14-18 14S45 17 42 8Z"/></svg>';
  function makeTeeCard(p, idx) {
    var Lx = L(), tx = Lx.tees[p.id], no = ('0' + (idx + 1)).slice(-2);
    var a = el('article', 'pcard'), pc = el('div', 'pc'), inn = el('div', 'pc-in');
    pc.setAttribute('role', 'button'); pc.tabIndex = 0; pc.setAttribute('aria-label', Lx.flip + ': ' + tx.name); pc.setAttribute('aria-pressed', 'false');
    var f = el('div', 'pc-f front'), fr = el('div', 'pc-frame'), ph = el('div', 'pc-photo tee');
    var empty = el('div', 'slot-empty'); empty.innerHTML = TEE_SVG; empty.appendChild(el('span', '', Lx.mockSoon)); ph.appendChild(empty);
    var im = el('img'); im.alt = tx.name + ' — ' + Lx.colorNames[p.colors[0]] + ' ' + Lx.altTee; im.draggable = false; im.hidden = true;
    im.addEventListener('load', function () { im.hidden = false; empty.hidden = true; });
    var cur = p.colors[0]; im.src = teeImg(p, cur); ph.appendChild(im);
    p.colors.slice(1).forEach(function (c) { var pre = new Image(); pre.src = teeImg(p, c); });
    var team = el('div', 'pc-team', Lx.teeAria), nb = el('div', 'pc-no', 'No.'); nb.appendChild(el('b', '', no));
    var plate = el('div', 'pc-plate'); plate.appendChild(el('small', '', tx.role)); plate.appendChild(el('strong', '', tx.name));
    var seal = el('div', 'pc-seal'); seal.appendChild(el('span', '', Lx.from)); seal.appendChild(el('b', '', money(p.price)));
    fr.appendChild(ph); fr.appendChild(team); fr.appendChild(nb); fr.appendChild(plate); fr.appendChild(seal); f.appendChild(fr);
    var b = el('div', 'pc-f back'), bk = el('div', 'pc-back'), hd = el('header');
    hd.appendChild(el('b', '', tx.name)); hd.appendChild(el('span', '', '#' + no)); bk.appendChild(hd);
    bk.appendChild(el('h4', '', Lx.scouting)); bk.appendChild(el('p', '', tx.desc));
    var tb = el('table'), rows = [[Lx.batting, tx.role], [Lx.stPrice, money(p.price)], [Lx.stColors, p.colors.map(function (c) { return Lx.colorNames[c]; }).join(' · ')], [Lx.stSizes, TEE_RANGE], [Lx.teeStyle, Lx.teeStyleVal], [Lx.stMade, Lx.madeTo]];
    rows.forEach(function (r) { var tr = el('tr'); tr.appendChild(el('th', '', r[0])); tr.appendChild(el('td', '', r[1])); tb.appendChild(tr); });
    bk.appendChild(tb); bk.appendChild(el('footer', '', Lx.teeSeries)); b.appendChild(bk);
    inn.appendChild(f); inn.appendChild(b); pc.appendChild(inn);
    var toggle = function () { var on = a.classList.toggle('flip'); pc.setAttribute('aria-pressed', on ? 'true' : 'false'); };
    pc.addEventListener('click', toggle);
    pc.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    var sw = swatches(p.colors, cur, function (c) { cur = c; im.src = teeImg(p, c); im.alt = tx.name + ' — ' + Lx.colorNames[c] + ' ' + Lx.altTee; });
    var act = el('div', 'pc-actions'), go = el('button', 'cta', Lx.buyNow), add = el('button', 'linkbtn caps u', Lx.addTee); go.type = 'button'; add.type = 'button';
    var szw = el('label', 'tsz'), szs = el('select'); szw.appendChild(el('span', 'label', Lx.teeSizeLbl)); var ask = el('option', '', Lx.chooseSize); ask.value = ''; szs.appendChild(ask); TEE_SIZES.forEach(function (z) { var o = el('option', '', Lx.sizes[z]); o.value = z; szs.appendChild(o); }); szw.appendChild(szs);
    var note = el('span', 'msg'); note.setAttribute('aria-live', 'polite');
    var guide = el('a', 'szlink', Lx.sizeHelp); guide.href = '/size-guide';
    var sized = function () { if (szs.value) return true; note.textContent = Lx.pickSize; szs.focus(); return false; };
    szs.addEventListener('change', function () { note.textContent = ''; });
    go.addEventListener('click', function () {
      if (!sized()) return;
      startCheckout([{ id: 'tee', tee: p.id, color: cur, size: szs.value, qty: 1 }], note, go);
    });
    add.addEventListener('click', function () {
      if (!sized()) return;
      var it = { id: 'tee', tee: p.id, color: cur, size: szs.value, qty: 1 };
      var same = st.cart.filter(function (x) { return x.id === 'tee' && x.tee === it.tee && x.color === it.color && x.size === it.size; })[0];
      if (same) same.qty += 1; else st.cart.push(it);
      note.textContent = Lx.teeAdded + tx.name; commit(); openBag(true);
    });
    var fl = el('button', 'linkbtn caps u', Lx.flip); fl.type = 'button'; fl.addEventListener('click', toggle);
    act.appendChild(go); act.appendChild(add); act.appendChild(fl);
    a.appendChild(pc); a.appendChild(sw); a.appendChild(szw); a.appendChild(guide); a.appendChild(act); a.appendChild(note); return a;
  }

  // ---- Showroom rack ----
  var HANG = {
    jersey: { back: '<path d="M170 98V36c0-8 10-10 10-20a10 10 0 0 0-20 0" fill="none" stroke="#8f98a7" stroke-width="4" stroke-linecap="round"/>', front: '' },
    cap: { back: '<path d="M170 60V36c0-8 10-10 10-20a10 10 0 0 0-20 0" fill="none" stroke="#8f98a7" stroke-width="4" stroke-linecap="round"/>', front: '<rect x="158" y="56" width="24" height="26" rx="4" fill="#d9a441" stroke="#1b2a4a" stroke-width="2.5"/><line x1="163" y1="64" x2="177" y2="64" stroke="#1b2a4a" stroke-width="2"/>' },
    ball: { back: '<path d="M170 74V36c0-8 10-10 10-20a10 10 0 0 0-20 0" fill="none" stroke="#8f98a7" stroke-width="4" stroke-linecap="round"/><path d="M170 74L76 236M170 74l94 162" stroke="#d9a441" stroke-width="3"/><circle cx="170" cy="76" r="6" fill="#d9a441" stroke="#7a560f" stroke-width="2"/><path d="M76 236a94 15 0 0 1 188 0" fill="none" stroke="#b78a33" stroke-width="4"/>', front: '<path d="M76 236a94 15 0 0 0 188 0" fill="none" stroke="#d9a441" stroke-width="5" stroke-linecap="round"/>' }
  };
  HANG.tee = HANG.jersey;
  st.room = st.room || 0;
  var slots = [];
  function room() { return TEES.concat(CAT); }
  function isTee(p) { return !!p.file; }
  function pName(p) { return isTee(p) ? L().tees[p.id].name : L().p[p.id].name; }
  function svg(inner) { return '<svg viewBox="0 0 340 440" aria-hidden="true">' + inner + '</svg>'; }
  function renderGrid() {
    fill($('grid'), CAT.map(makeCard));
    fill($('teeGrid'), TEES.map(makeTeeCard));
    var tr = $('track'); slots = [];
    fill(tr, room().map(function (p, i) {
      var sl = el('div', isTee(p) ? 'slot tee' : 'slot'), h = el('div', 'hang'), im = el('img'), hg = isTee(p) ? HANG.tee : HANG[p.id];
      sl.setAttribute('data-id', p.id);
      im.src = isTee(p) ? teeCut(p) : CUT[p.id]; im.alt = isTee(p) ? pName(p) + ' — ' + L().altTee : pName(p) + ' — ' + L().altP[p.id]; im.draggable = false;
      h.innerHTML = svg(hg.back); h.appendChild(im);
      if (hg.front) h.insertAdjacentHTML('beforeend', svg(hg.front));
      sl.appendChild(h);
      sl.addEventListener('click', function () { if (i === st.room) openCard(p); else go(i); });
      slots.push(sl); return sl;
    }));
    go(st.room, true);
  }
  function go(i, quiet) {
    var R = room(), n = R.length; i = Math.max(0, Math.min(n - 1, i));
    var dir = i > st.room ? 1 : -1, moved = i !== st.room; st.room = i;
    var rack = $('rack'), sw = slots[0] ? slots[0].offsetWidth : 0;
    $('track').style.transform = 'translateX(' + (rack.clientWidth / 2 - (i + .5) * sw) + 'px)';
    slots.forEach(function (sl, k) {
      sl.classList.toggle('on', k === i); sl.setAttribute('aria-hidden', k === i ? 'false' : 'true');
      if (moved && !quiet) { sl.style.setProperty('--dir', dir); sl.classList.remove('swing'); void sl.offsetWidth; sl.classList.add('swing'); }
    });
    $('rPrev').disabled = i === 0; $('rNext').disabled = i === n - 1;
    var p = R[i], t = $('htag'), tee = isTee(p);
    t.innerHTML = '';
    t.appendChild(el('span', 'caps role', tee ? L().tees[p.id].role + ' · No. 0' + (TEES.indexOf(p) + 1) : L().roles[p.id] + ' · No. ' + CARD_NO[p.id]));
    t.appendChild(el('h3', '', pName(p)));
    t.appendChild(el('span', 'price', money(p.price)));
    var b = el('div', 'btns'), see = el('button', 'ghost', L().seeCard), d = el('a', 'cta', tee ? L().teeLink : L().designLink);
    see.type = 'button'; see.addEventListener('click', function () { openCard(p); });
    if (tee) { d.href = '#tees'; } else { d.href = '/disenar?p=' + p.id; }
    b.appendChild(see); b.appendChild(d); t.appendChild(b);
    var dots = el('div', 'dots');
    R.forEach(function (c, k) {
      var x = el('button'); x.type = 'button'; x.setAttribute('aria-label', L().pieceOf(k + 1, n) + ' · ' + pName(c));
      x.setAttribute('aria-current', k === i ? 'true' : 'false'); x.addEventListener('click', function () { go(k); }); dots.appendChild(x);
    });
    t.appendChild(dots);
  }
  function openCard(p) {
    var dl = $('cardDlg'), box = $('dlgCard');
    box.innerHTML = ''; box.appendChild(isTee(p) ? makeTeeCard(p, TEES.indexOf(p)) : makeCard(p));
    if (dl.showModal) { if (!dl.open) dl.showModal(); } else dl.setAttribute('open', '');
  }
  function closeCard() { var dl = $('cardDlg'); if (dl.open) { if (dl.close) dl.close(); else dl.removeAttribute('open'); } }
  $('dlgX').addEventListener('click', closeCard);
  $('cardDlg').addEventListener('click', function (e) { if (e.target === e.currentTarget) closeCard(); });
  $('rPrev').addEventListener('click', function () { go(st.room - 1); });
  $('rNext').addEventListener('click', function () { go(st.room + 1); });
  $('rack').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(st.room - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(st.room + 1); }
  });
  (function () {
    var sx = null, sy = 0, rack = $('rack');
    rack.addEventListener('pointerdown', function (e) { if (e.target.closest('.rbtn')) return; sx = e.clientX; sy = e.clientY; });
    rack.addEventListener('pointerup', function (e) {
      if (sx == null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swallow = true; go(st.room + (dx < 0 ? 1 : -1)); setTimeout(function () { swallow = false; }, 0); }
    });
    var swallow = false;
    rack.addEventListener('click', function (e) { if (swallow) { e.stopPropagation(); e.preventDefault(); } }, true);
    window.addEventListener('resize', function () { $('track').style.transition = 'none'; go(st.room, true); void $('track').offsetWidth; $('track').style.transition = ''; });
  })();
  function pick(id) { st.prod = id; st.angle = 0; $('logoMsg').textContent = ''; $('addMsg').textContent = ''; $('logo').value = ''; render(); }

  var artEls = []; // uploaded-file elements, in the same order as arts()
  // Built-in name and numbers: where each one sits (x, y in % of the jersey) and its size (s, 1 = standard).
  var TEXTS = [['numFront', 'tNumFront', 0], ['nameBack', 'tName', 180], ['numBack', 'tNumBack', 180]];
  var DEF = { numFront: { x: 49.7, y: 30, s: 1 }, nameBack: { x: 53.4, y: 29, s: 1 }, numBack: { x: 53.4, y: 50, s: 1 } };
  function defPos() { var o = {}; for (var k in DEF) o[k] = { x: DEF[k].x, y: DEF[k].y, s: DEF[k].s }; return o; }
  st.pos = defPos(); st.tsel = 'numFront';
  function moved() { var o = {}, any = false; for (var k in DEF) { var a = st.pos[k], d = DEF[k]; if (a.x !== d.x || a.y !== d.y || a.s !== d.s) { o[k] = [a.x, a.y, Math.round(a.s * 100)]; any = true; } } return any ? o : null; }
  // ---- Print areas: artwork, name and numbers must stay inside these boxes (x0, y0, x1, y1 in % of the photo).
  // Cap: the flat part of the one-piece front, below the short pleat.
  // Jersey front: two chest columns beside the button placket and the belly below it. Back: between the sleeves.
  var ZONES = { jersey: { front: [[43, 21, 56, 85], [62, 21, 69.5, 85], [43, 33, 69.5, 85]], back: [[37.5, 23, 68.3, 84]] }, cap: { front: [[33.5, 34.5, 64, 55.4]] } };
  // Outline of each face's print area as drawn on screen (same shape as the boxes above, merged).
  var OUTLINE = { jersey: { front: 'M43 21H56V33H62V21H69.5V85H43Z', back: 'M37.5 23H68.3V84H37.5Z' }, cap: { front: 'M33.5 34.5H64V55.4H33.5Z' } };
  function zonesFor(side) { var z = ZONES[st.prod]; return z ? z[side] : null; }
  // Best spot for a box of w x h (%) wanted at x, y: inside the nearest print area, shrunk (k < 1) only if it cannot fit.
  function fit(side, x, y, w, h) {
    var zs = zonesFor(side), best = null;
    if (!zs || !w || !h) return { x: x, y: y, k: 1 };
    zs.forEach(function (z) {
      var k = Math.min(1, (z[2] - z[0]) / w, (z[3] - z[1]) / h), ww = w * k, hh = h * k;
      var cx = Math.max(z[0] + ww / 2, Math.min(z[2] - ww / 2, x)), cy = Math.max(z[1] + hh / 2, Math.min(z[3] - hh / 2, y));
      var d = (cx - x) * (cx - x) + (cy - y) * (cy - y) + (1 - k) * 1e5;
      if (!best || d < best.d) best = { x: cx, y: cy, k: k, d: d };
    });
    return best;
  }
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  function boxOf(node) { var f = node.parentNode; return f && f.offsetWidth && f.offsetHeight > f.offsetWidth * .6 && node.offsetWidth ? { w: node.offsetWidth / f.offsetWidth * 100, h: node.offsetHeight / f.offsetHeight * 100 } : null; }
  function drawZones() {
    [['front', 'zonesFront'], ['back', 'zonesBack']].forEach(function (z) {
      var box = $(z[1]); box.innerHTML = '';
      var o = OUTLINE[st.prod] && OUTLINE[st.prod][z[0]];
      if (o) box.innerHTML = '<svg class="zone" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' + o + '"/></svg>';
    });
    $('stage').classList.toggle('zones-on', !!ZONES[st.prod]);
  }
  function hot(on) { $('stage').classList.toggle('zones-hot', on); }
  // Puts every name, number and file back inside the print areas. Returns true if a text had to shrink.
  function keepInside() {
    if (!ZONES[st.prod]) return false;
    var shrunk = false;
    TEXTS.forEach(function (t) {
      var n = $(t[0]); if (n.hidden) return;
      var b = boxOf(n); if (!b) return;
      var a = st.pos[t[0]], f = fit(n.parentNode.id === 'back' ? 'back' : 'front', a.x, a.y, b.w, b.h);
      a.x = r1(f.x); a.y = r1(f.y); n.style.left = a.x + '%'; n.style.top = a.y + '%';
      if (f.k < .999) { a.s = Math.max(.5, Math.floor(a.s * f.k * 100) / 100); shrunk = true; }
    });
    arts().forEach(function (lg, i) {
      var im = artEls[i]; if (!im) return;
      var b = boxOf(im); if (!b) return;
      var f = fit(lg.side === 'back' ? 'back' : 'front', lg.x, lg.y, b.w, b.h);
      if (f.k < .999) { lg.w = Math.max(4, Math.floor(lg.w * f.k * 10) / 10); im.style.width = lg.w + '%'; f = fit(lg.side === 'back' ? 'back' : 'front', lg.x, lg.y, b.w * f.k, b.h * f.k); }
      lg.x = r1(f.x); lg.y = r1(f.y); im.style.left = lg.x + '%'; im.style.top = lg.y + '%';
    });
    return shrunk;
  }
  function placeText() {
    TEXTS.forEach(function (t) {
      var e = $(t[0]), a = st.pos[t[0]];
      e.style.left = a.x + '%'; e.style.top = a.y + '%'; e.style.setProperty('--s', a.s);
      e.classList.toggle('on', st.tsel === t[0]);
    });
    fill($('texts'), TEXTS.map(function (t) {
      return chip(L()[t[1]], st.tsel === t[0], function () { st.tsel = t[0]; st.angle = t[2]; applyAngle(); placeText(); });
    }));
    $('textS').value = Math.round(st.pos[st.tsel].s * 100);
  }
  TEXTS.forEach(function (t) {
    var e = $(t[0]), drag = null;
    e.addEventListener('pointerdown', function (ev) {
      ev.stopPropagation(); ev.preventDefault();
      var a = st.pos[t[0]], r = e.parentNode.getBoundingClientRect();
      drag = { r: r, dx: a.x - (ev.clientX - r.left) / r.width * 100, dy: a.y - (ev.clientY - r.top) / r.height * 100 };
      if (st.tsel !== t[0]) { st.tsel = t[0]; placeText(); }
      hot(true);
      try { e.setPointerCapture(ev.pointerId); } catch (err) {}
    });
    e.addEventListener('pointermove', function (ev) {
      if (!drag) return;
      ev.stopPropagation();
      var a = st.pos[t[0]];
      var x = (ev.clientX - drag.r.left) / drag.r.width * 100 + drag.dx, y = (ev.clientY - drag.r.top) / drag.r.height * 100 + drag.dy;
      var b = boxOf(e), f = b ? fit(t[2] ? 'back' : 'front', x, y, b.w, b.h) : { x: x, y: y };
      a.x = r1(Math.max(5, Math.min(95, f.x))); a.y = r1(Math.max(5, Math.min(95, f.y)));
      e.style.left = a.x + '%'; e.style.top = a.y + '%';
    });
    var end = function (ev) { ev.stopPropagation(); drag = null; hot(false); };
    e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end);
  });
  $('textS').addEventListener('input', function (e) { st.pos[st.tsel].s = (Number(e.target.value) || 100) / 100; render(); });
  $('textReset').addEventListener('click', function () { st.pos = defPos(); render(); });
  function placeLogo() {
    artEls = [];
    var old = document.querySelectorAll('.userlogo');
    for (var i = 0; i < old.length; i++) old[i].remove();
    var list = arts(), p = cur(), cur1 = sel();
    $('logoTools').hidden = list.length === 0;
    $('sides').hidden = !p.back;
    list.forEach(function (lg, idx) {
      var face = (p.back && lg.side === 'back') ? $('back') : $('front');
      var im = el('img', 'userlogo'); im.src = lg.src; im.alt = L().fileWord + (idx + 1); im.draggable = false;
      im.style.left = lg.x + '%'; im.style.top = lg.y + '%'; im.style.width = lg.w + '%';
      im.style.outlineStyle = lg === cur1 ? 'solid' : 'dashed';
      var drag = null;
      im.addEventListener('pointerdown', function (e) {
        e.stopPropagation(); e.preventDefault();
        if (st.sel[p.id] !== idx) { st.sel[p.id] = idx; syncTools(); }
        if (p.back) { st.angle = lg.side === 'back' ? 180 : 0; applyAngle(); }
        drag = face.getBoundingClientRect(); hot(true);
        try { im.setPointerCapture(e.pointerId); } catch (err) {}
      });
      im.addEventListener('pointermove', function (e) {
        if (!drag) return;
        e.stopPropagation();
        var x = (e.clientX - drag.left) / drag.width * 100, y = (e.clientY - drag.top) / drag.height * 100;
        var b = boxOf(im), f = b ? fit(lg.side === 'back' ? 'back' : 'front', x, y, b.w, b.h) : { x: x, y: y };
        lg.x = r1(Math.max(5, Math.min(95, f.x))); lg.y = r1(Math.max(5, Math.min(95, f.y)));
        im.style.left = lg.x + '%'; im.style.top = lg.y + '%';
      });
      var end = function (e) { e.stopPropagation(); drag = null; hot(false); };
      im.addEventListener('pointerup', end); im.addEventListener('pointercancel', end);
      im.addEventListener('load', function () { keepInside(); });
      face.appendChild(im); artEls.push(im);
    });
    syncTools();
  }
  // Controls for the selected file: which one, which side, how big.
  function syncTools() {
    var list = arts(), lg = sel(), p = cur();
    for (var i = 0; i < artEls.length; i++) artEls[i].style.outlineStyle = list[i] === lg ? 'solid' : 'dashed';
    if (!lg) return;
    fill($('pieces'), list.map(function (x, idx) {
      return chip(L().fileWord + (idx + 1), x === lg, function () { st.sel[p.id] = idx; if (p.back) st.angle = x.side === 'back' ? 180 : 0; applyAngle(); syncTools(); });
    }));
    $('logoW').value = lg.w;
    fill($('sides'), [['front', L().front, 0], ['back', L().back, 180]].map(function (s) {
      return chip(s[1], lg.side === s[0], function () { lg.side = s[0]; st.angle = s[2]; render(); });
    }));
  }
  function applyAngle() {
    var a = cur().back ? st.angle : 0;
    $('spin').style.transform = 'rotateY(' + a + 'deg)'; $('angle').value = a;
  }
  // One-size pieces need no choice; for the rest the customer has to pick, so nobody gets a size by accident.
  function sizeOf(p) { return st.size[p.id] || (p.sizes.length === 1 ? p.sizes[0] : ''); }
  function render() {
    var p = cur(), tx = L().p[p.id], isJ = p.id === 'jersey', isB = p.id === 'ball';
    $('help').textContent = tx.help;
    fill($('tabs'), CAT.map(function (c) { return chip(L().p[c.id].short, c.id === st.prod, function () { pick(c.id); }); }));
    var own = isJ && st.font === 'own';
    $('fJersey').hidden = !isJ || own; $('ownHint').hidden = !own; $('fText').hidden = !isJ || own; $('fTexto').hidden = !isB; $('fLetter').hidden = !isJ;
    var fo = FONTS.filter(function (f) { return f[0] === st.font; })[0] || FONTS[0];
    $('spin').style.setProperty('--letter', fo[1]); $('spin').style.setProperty('--k', fo[2]);
    fill($('letters'), FONTS.map(function (f) {
      var c = chip(L().fonts[f[0]], !own && f[0] === fo[0], function () { st.font = f[0]; render(); });
      c.style.fontFamily = f[1] + ', Barlow, sans-serif'; c.style.fontSize = '15px'; c.style.letterSpacing = '.04em';
      return c;
    }).concat([chip(L().fonts.own, own, function () { st.font = 'own'; render(); })]));
    $('nombre').value = st.nombre; $('numero').value = st.numero; $('texto').value = st.texto;
    $('fColor').hidden = !p.colors;
    if (p.colors) fill($('colors'), p.colors.map(function (c) { return chip(L().colorNames[c], c === colorOf(p), function () { st.color[p.id] = c; $('addMsg').textContent = ''; render(); }); }));
    var size = sizeOf(p);
    fill($('sizes'), p.sizes.map(function (s) { return chip(L().sizes[s], s === size, function () { st.size[p.id] = s; $('addMsg').textContent = ''; render(); }); }));
    $('add').textContent = L().addTo + ' · ' + money(p.price);
    if ($('frontImg').getAttribute('src') !== photoOf(p)) $('frontImg').src = photoOf(p); $('frontImg').alt = tx.name + L().frontView;
    $('back').hidden = !p.back; if (p.back) { if ($('backImg').getAttribute('src') !== p.back) $('backImg').src = p.back; $('backImg').alt = L().backView; }
    $('turn').hidden = !p.back; $('stage').style.cursor = p.back ? 'grab' : 'default';
    $('numFront').hidden = !isJ || own; $('numFront').textContent = st.numero; $('numBack').textContent = st.numero; $('numBack').hidden = own;
    var nb = $('nameBack'); nb.textContent = st.nombre; nb.hidden = own;
    var n = Math.max(st.nombre.length, 1); nb.style.fontSize = ((n <= 6 ? 8 : Math.max(3.8, 8 * 6 / n)) * fo[2] * st.pos.nameBack.s).toFixed(2) + 'cqw';
    var en = $('engrave'); en.hidden = !isB; en.textContent = st.texto;
    var t = Math.max(st.texto.length, 1); en.style.fontSize = (t <= 6 ? 8 : Math.max(3, 8 * 6 / t)).toFixed(2) + 'cqw';
    drawZones(); placeText(); placeLogo(); applyAngle();
    if (keepInside() && !render.again) { render.again = true; render(); render.again = false; }
  }
  $('nombre').addEventListener('input', function (e) { st.nombre = e.target.value.toUpperCase().replace(/[^A-ZÁÉÍÓÚÑÜ .'-]/g, '').slice(0, 12); render(); });
  $('numero').addEventListener('input', function (e) { st.numero = e.target.value.replace(/[^0-9]/g, '').slice(0, 2); render(); });
  $('texto').addEventListener('input', function (e) { st.texto = e.target.value.slice(0, 16); render(); });
  // Show the side of the jersey that is being typed on.
  $('nombre').addEventListener('focus', function () { st.tsel = 'nameBack'; st.angle = 180; applyAngle(); placeText(); });
  $('numero').addEventListener('focus', function () { st.tsel = 'numFront'; st.angle = 0; applyAngle(); placeText(); });
  $('angle').addEventListener('input', function (e) { st.angle = Number(e.target.value) || 0; applyAngle(); });
  $('toFront').addEventListener('click', function () { st.angle = 0; applyAngle(); });
  $('toBack').addEventListener('click', function () { st.angle = 180; applyAngle(); });
  var spinDrag = null, stage = $('stage');
  stage.addEventListener('pointerdown', function (e) { if (cur().back) spinDrag = { x: e.clientX, a: st.angle }; });
  stage.addEventListener('pointermove', function (e) {
    if (!spinDrag) return;
    var a = (spinDrag.a + (e.clientX - spinDrag.x) * 0.8) % 360; if (a < 0) a += 360;
    st.angle = Math.round(a); applyAngle();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { stage.addEventListener(ev, function () { spinDrag = null; }); });

  $('logo').addEventListener('change', function (e) {
    var files = Array.prototype.slice.call(e.target.files || []), msg = $('logoMsg'), p = cur();
    e.target.value = '';
    if (!files.length) return;
    files.forEach(function (f) {
      if (f.type !== 'image/png') { msg.textContent = L().notPng; return; }
      if (f.size > 10 * 1024 * 1024) { msg.textContent = L().tooBig; return; }
      var r = new FileReader();
      r.onload = function () {
        var im = new Image();
        im.onload = function () {
          if (st.prod !== p.id) return;
          var list = arts();
          if (list.length >= MAX_FILES) { msg.textContent = L().maxFiles; return; }
          var side = (p.back && st.angle > 90 && st.angle < 270) ? 'back' : 'front';
          // offset each new file a little so they do not land exactly on top of each other
          list.push({ src: r.result, x: p.logo[0], y: Math.min(90, p.logo[1] + list.length * 6), w: p.logo[2], side: side });
          st.sel[p.id] = list.length - 1;
          var small = Math.max(im.naturalWidth, im.naturalHeight) < 1000;
          msg.textContent = (small ? L().logoSmall : L().logoOk)(im.naturalWidth, im.naturalHeight);
          render();
        };
        im.onerror = function () { msg.textContent = L().unreadable; };
        im.src = r.result;
      };
      r.readAsDataURL(f);
    });
  });
  $('logoW').addEventListener('input', function (e) {
    var lg = sel(); if (!lg) return;
    lg.w = Number(e.target.value) || 28;
    var i = arts().indexOf(lg);
    if (artEls[i]) artEls[i].style.width = lg.w + '%';
    keepInside(); e.target.value = lg.w;
  });
  $('logoRemove').addEventListener('click', function () {
    var list = arts(), i = list.indexOf(sel());
    if (i >= 0) list.splice(i, 1);
    st.sel[st.prod] = Math.max(0, i - 1); $('logoMsg').textContent = ''; render();
  });

  // ---- Bag (kept in the browser so it survives a reload) ----
  function detail(it) {
    var d = [];
    if (it.id === 'tee') return L().colorNames[it.color] + ' · ' + L().sizeWord + L().sizes[it.size];
    if (it.id === 'cap') d.push(L().colorNames[it.color]);
    if (it.id === 'jersey') d.push(it.font === 'own' ? L().fonts.own : (it.nombre || L().noName) + ' #' + (it.numero || '0') + (it.font && L().fonts[it.font] ? ' · ' + L().fonts[it.font] : ''));
    if (it.place) d.push(L().customPlace);
    if (it.design) d.push(L().designWord + it.design);
    if (it.id === 'ball' && it.texto) d.push(L().engraved + it.texto);
    var nf = it.files || (it.logo ? 1 : 0);
    if (nf) d.push(L().withFiles(nf));
    d.push(L().sizeWord + L().sizes[it.size]);
    return d.join(' · ');
  }
  function priceOf(id) { var p = CAT.filter(function (c) { return c.id === id; })[0]; return p ? p.price : 0; }
  function unit(it) { return it.id === 'tee' ? TEES[0].price : priceOf(it.id); }
  function itemName(it) { return it.id === 'tee' ? L().tees[it.tee].name : L().p[it.id].name; }
  function validSize(it) { return it.id === 'tee' ? TEE_SIZES.indexOf(it.size) >= 0 : CAT.some(function (c) { return c.id === it.id && c.sizes.indexOf(it.size) >= 0 && (!c.colors || c.colors.indexOf(it.color) >= 0); }); }
  function renderBag() {
    st.cart = st.cart.filter(function (it) { return it && unit(it) > 0 && it.qty > 0 && validSize(it) && (it.id !== 'tee' || (L().tees[it.tee] && L().colorNames[it.color])); });
    var count = 0, sum = 0;
    fill($('bagList'), st.cart.map(function (it, i) {
      count += it.qty; sum += it.qty * unit(it);
      var r = el('div', 'row'), info = el('div', 'info');
      info.appendChild(el('span', '', itemName(it))); info.appendChild(el('span', '', detail(it)));
      var q = el('div', 'qty'), minus = el('button', '', '−'), out = el('output', '', String(it.qty)), plus = el('button', '', '+');
      minus.type = plus.type = 'button'; minus.setAttribute('aria-label', L().less); plus.setAttribute('aria-label', L().more1);
      minus.addEventListener('click', function () { it.qty -= 1; commit(); });
      plus.addEventListener('click', function () { it.qty += 1; commit(); });
      q.appendChild(minus); q.appendChild(out); q.appendChild(plus);
      var rm = el('button', 'linkbtn caps u', L().remove); rm.type = 'button';
      rm.addEventListener('click', function () { st.cart.splice(i, 1); commit(); });
      r.appendChild(info); r.appendChild(q); r.appendChild(el('span', 'price', money(it.qty * unit(it)))); r.appendChild(rm);
      return r;
    }));
    $('bagCount').textContent = count; $('bagSum').textContent = money(sum);
    $('bagEmpty').hidden = count > 0; $('bagTotal').hidden = count === 0; $('bagClear').hidden = count === 0;
    $('checkoutBtn').hidden = count === 0;
    $('bagCustomNote').hidden = !st.cart.some(function (it) { return it.id !== 'tee'; });
  }
  function commit() { save('ld-cart', st.cart); renderBag(); }
  function openBag(open) { $('bag').hidden = !open; $('bagBtn').setAttribute('aria-expanded', open ? 'true' : 'false'); }
  $('bagBtn').addEventListener('click', function () { openBag($('bag').hidden); });
  $('bagClear').addEventListener('click', function () { st.cart = []; commit(); });
  // ---- Checkout (Stripe's own payment page opens; the card never touches this site) ----
  var paying = false;
  function cartItems(list) { return list.map(function (it) { return { id: it.id, tee: it.tee, color: it.color, size: it.size, qty: it.qty, font: it.font, nombre: it.nombre, numero: it.numero, texto: it.texto, files: it.files, design: it.design }; }); }
  // Sends the given items to Stripe's payment page. msgEl shows status; btn is disabled while we wait.
  function startCheckout(list, msgEl, btn) {
    if (paying || !list.length) return;
    if (list.some(function (it) { return (it.files || it.font === 'own') && !it.design; })) { msgEl.textContent = L().artMissing; return; }
    paying = true; btn.disabled = true; msgEl.textContent = L().checkoutGo;
    var fail = function (text) { msgEl.textContent = text; paying = false; btn.disabled = false; };
    fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cartItems(list), lang: lang }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
      .then(function (x) {
        if (x.ok && x.j.url) { window.location.href = x.j.url; return; }
        fail(x.status === 503 ? L().checkoutOff : L().checkoutErr);
      }, function () { fail(L().checkoutErr); });
  }
  $('checkoutBtn').addEventListener('click', function () { startCheckout(st.cart, $('bagMsg'), $('checkoutBtn')); });
  (function () {
    var m = /[?&]checkout=(success|cancel)/.exec(window.location.search);
    if (!m) return;
    if (m[1] === 'success') { st.cart = []; commit(); }
    openBag(true); $('bagMsg').textContent = m[1] === 'success' ? L().paidMsg : L().cancelMsg;
    if (window.history && history.replaceState) history.replaceState(null, '', window.location.pathname + window.location.hash);
  })();
  // ---- Saving a design (uploaded files go to storage, the design goes to the database) ----
  var blobLib = null;
  function loadBlob() {
    if (!blobLib) blobLib = new Promise(function (ok, fail) {
      var sc = document.createElement('script'); sc.src = 'vendor/blob-client.js';
      sc.onload = function () { ok(window.LDBlob); }; sc.onerror = function () { blobLib = null; fail(new Error('upload library')); };
      document.head.appendChild(sc);
    });
    return blobLib;
  }
  function rid() { var a = new Uint8Array(8); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
  // Each file is uploaded once; its address is kept on the file so adding the same design again does not upload it twice.
  function uploadFile(lg) {
    if (lg.url) return Promise.resolve(lg.url);
    return Promise.all([loadBlob(), fetch(lg.src).then(function (r) { return r.blob(); })]).then(function (v) {
      return v[0].upload('uploads/' + rid() + '.png', v[1], { access: 'public', handleUploadUrl: '/api/upload', contentType: 'image/png' });
    }).then(function (b) { lg.url = b.url; return b.url; });
  }
  function saveDesign(it, list) {
    return Promise.all(list.map(uploadFile)).then(function (urls) {
      var d = { id: it.id, size: it.size, color: it.color, font: it.font, nombre: it.nombre, numero: it.numero, texto: it.texto, place: it.place,
        files: list.map(function (lg, i) { return { url: urls[i], side: lg.side || 'front', x: lg.x, y: lg.y, w: lg.w }; }) };
      return fetch('/api/designs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    }).then(function (r) { if (!r.ok) throw new Error('save ' + r.status); return r.json(); }).then(function (j) { if (!j.id) throw new Error('save'); return j.id; });
  }
  var saving = false;
  $('add').addEventListener('click', function () {
    if (saving) return;
    var p = cur(), list = arts().slice();
    var it = { id: p.id, size: sizeOf(p), files: list.length, qty: 1 };
    if (!it.size) { $('addMsg').textContent = L().pickSize; return; }
    if (p.id === 'jersey' && st.font === 'own' && !list.length) { $('addMsg').textContent = L().needArt; return; }
    if (p.id === 'jersey') { it.font = st.font; if (st.font !== 'own') { it.nombre = st.nombre; it.numero = st.numero; var mv = moved(); if (mv) it.place = mv; } }
    if (p.colors) it.color = colorOf(p);
    if (p.id === 'ball') it.texto = st.texto;
    var put = function (note) {
      var key = function (x) { return [x.id, x.color || '', x.size, x.files, x.nombre, x.numero, x.texto, x.font, JSON.stringify(x.place || ''), x.design || ''].join('|'); };
      var same = it.design ? null : st.cart.filter(function (x) { return !x.design && key(x) === key(it); })[0];
      if (same) same.qty += 1; else st.cart.push(it);
      $('addMsg').textContent = L().added + L().p[p.id].name + '.' + (note ? ' ' + note : '');
      commit(); openBag(true);
    };
    saving = true; $('add').disabled = true; $('addMsg').textContent = L().saving;
    saveDesign(it, list).then(function (id) { it.design = id; put(''); }, function () {
      // Without the saved design we would never see the files or the placement, so do not sell the piece.
      if (list.length) $('addMsg').textContent = L().artFailed;
      else if (it.place) $('addMsg').textContent = L().placeFailed;
      else put('');
    })
      .then(function () { saving = false; $('add').disabled = false; });
  });

  var joining = false;
  $('news').addEventListener('submit', function (e) {
    e.preventDefault();
    if (joining) return;
    var out = $('newsMsg');
    joining = true; out.textContent = L().subSending;
    fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('email').value, lang: lang }) })
      .then(function (r) {
        out.textContent = r.ok ? L().subscribed : r.status === 400 ? L().subBad : L().subErr;
        if (r.ok) $('email').value = '';
      }, function () { out.textContent = L().subErr; })
      .then(function () { joining = false; });
  });
  $('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!CONTACT_EMAIL) { $('cOut').textContent = L().cSoon; return; }
    var subject = 'Little Dugout — ' + $('cAbout').value;
    var body = $('cMsg').value + '\n\n' + $('cName').value + '\n' + $('cEmail').value;
    $('cOut').textContent = L().cOpening;
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  // ---- Instagram ----
  function renderReelsLinks() { var a = document.querySelectorAll('#reels blockquote > a'); for (var i = 0; i < a.length; i++) a[i].textContent = L().igView; }
  (function () {
    var box = $('reels');
    REELS.forEach(function (url) {
      var q = el('blockquote', 'instagram-media');
      q.setAttribute('data-instgrm-permalink', url); q.setAttribute('data-instgrm-version', '14');
      var a = el('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
      q.appendChild(a); box.appendChild(q);
    });
    if (HAS_HOME && REELS.length) { var sc = el('script'); sc.async = true; sc.src = 'https://www.instagram.com/embed.js'; document.body.appendChild(sc); }
  })();

  ['frontImg', 'backImg'].forEach(function (id) { $(id).addEventListener('load', function () { render(); }); });
  if (HAS_DESIGN) { var mp = /[?&]p=(jersey|cap|ball)/.exec(window.location.search); if (mp) st.prod = mp[1]; var mc = /[?&]c=([a-z-]+)/.exec(window.location.search); if (mc && cur().colors && cur().colors.indexOf(mc[1]) >= 0) st.color[st.prod] = mc[1]; }
  applyLang();
  if (HAS_DESIGN && document.fonts && document.fonts.ready) document.fonts.ready.then(function () { render(); });
})();
