// Pantalla «Aplicar tema» de Susejing Sakura — con portadas
const THEMES = [
  { id: "maid-fence", nombre: "Maid Valla", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/maid-fence.webp" },
  { id: "halloween-devil", nombre: "Halloween Diablo", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/halloween-devil.webp" },
  { id: "cafe-maid", nombre: "Café Maid", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/cafe-maid.webp" },
  { id: "sky-duo", nombre: "Cielo Duo", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/sky-duo.webp" },
  { id: "moon-twins", nombre: "Luna Gemelas", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/moon-twins.webp" },
  { id: "night-wave", nombre: "Noche Ola", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/night-wave.webp" },
  { id: "sakura-hug", nombre: "Sakura Abrazo", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/sakura-hug.webp" },
  { id: "grass-couple", nombre: "Hierba Pareja", cover: "https://raw.githubusercontent.com/Susejing-Themes-Sakura/main/grass-couple.webp" },
];
const PACK_TITLE = "Susejing Sakura";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    var kids = [];
    if (t.cover) {
      kids.push({ type: "Image", url: t.cover, aspect: "16:9", fit: "cover", key: "cover_" + t.id });
    }
    kids.push({ type: "Row", mainAxisAlignment: "spaceBetween", crossAxisAlignment: "center", children: [
      { type: "Text", text: t.nombre, style: "h3" },
      { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
    ] });
    kids.push({
      type: "ElevatedButton",
      labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
      labelTextEn: on ? "Back to Kino theme" : "Apply theme",
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
    });
    return { type: "Card", key: "t_" + t.id, children: [{ type: "Column", padding: 14, gap: 8, children: kids }] };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    { type: "Text", text: es ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia." : "Tap Apply to use the theme across the app. Also in Settings > Appearance.", style: "body", color: "muted" }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton", icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: PACK_TITLE,
      leading: { type: "IconButton", icon: "close", labelText: es ? "Cerrar" : "Close", onPressed: { close: true } } },
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: children }] }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
