/* eslint-disable @next/next/no-img-element */
// BAR WEEK ARMENIA 2026 — Banner promocional (prefijo CSS: bwa-)

const css = `
.bwa{
  --bwa-cream:#F6E6CF;--bwa-orange:#FCAE4C;--bwa-copper:#C87941;--bwa-dark:#151515;
  position:relative;width:100%;overflow:hidden;
  background:#151515 url('https://asobares.org/wp-content/uploads/2026/10/Fondo.jpg') center/cover no-repeat;
  color:var(--bwa-cream);font-family:'Poppins',sans-serif;line-height:1.4;
  container-type:inline-size;
}
.bwa *,.bwa *::before,.bwa *::after{box-sizing:border-box;font-family:'Poppins',sans-serif;}
.bwa p,.bwa h2{margin:0;padding:0;color:inherit;letter-spacing:normal;text-transform:none;}
.bwa img{display:block;max-width:100%;height:auto;border:0;}
.bwa a{text-decoration:none;}
.bwa::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(21,21,21,.92) 0%,rgba(21,21,21,.78) 55%,rgba(21,21,21,.55) 100%);}

.bwa-photo{flex:0 0 auto;width:clamp(190px,15vw,260px);aspect-ratio:4/5;border-radius:20px;overflow:hidden;position:relative;border:2px solid rgba(252,174,76,.55);box-shadow:0 18px 40px rgba(0,0,0,.45);transform:rotate(-2deg);}
.bwa .bwa-photo img{width:100%;height:100%;max-width:none;object-fit:cover;}
.bwa-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,21,21,0) 55%,rgba(21,21,21,.55) 100%);}

.bwa-in{position:relative;z-index:1;width:100%;max-width:1600px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:48px;padding:48px clamp(24px,5vw,90px);}
.bwa-logo{width:clamp(200px,17vw,280px);flex:0 0 auto;}
.bwa-info{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;}
.bwa p.bwa-kicker{font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--bwa-orange);margin-bottom:6px;}
.bwa h2.bwa-date{font-size:clamp(26px,2.8vw,42px);font-weight:800;line-height:1.15;color:var(--bwa-cream);margin-bottom:6px;}
.bwa p.bwa-tags{font-size:14px;font-weight:400;opacity:.88;margin-bottom:16px;}
.bwa-stats{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;}
.bwa-stat{display:flex;align-items:baseline;gap:6px;padding:8px 14px;border-radius:999px;background:rgba(246,230,207,.08);border:1px solid rgba(246,230,207,.18);}
.bwa-stat b{font-size:18px;font-weight:800;color:var(--bwa-orange);line-height:1;}
.bwa-stat--price{background:var(--bwa-orange);border-color:var(--bwa-orange);color:var(--bwa-dark);align-items:center;padding:10px 18px;}
.bwa-stat--price b{color:var(--bwa-dark);font-size:16px;}
.bwa-stat svg{width:18px;height:18px;fill:none;stroke:var(--bwa-dark);stroke-width:2.2;}
.bwa a.bwa-logo{display:block;flex:0 0 auto;}
.bwa .bwa-logo img{width:100%;}

.bwa-side{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:18px;}
.bwa a.bwa-btn,.bwa a.bwa-btn:visited{
  display:inline-flex;align-items:center;gap:10px;white-space:nowrap;
  background:var(--bwa-orange);color:var(--bwa-dark);
  font-size:15px;font-weight:700;line-height:1;
  padding:17px 26px;border-radius:999px;border:0;
  box-shadow:0 10px 26px rgba(252,174,76,.3);transition:transform .25s ease, background .25s ease;
}
.bwa a.bwa-btn:hover,.bwa a.bwa-btn:focus{background:var(--bwa-cream);color:var(--bwa-dark);transform:translateY(-2px);}
.bwa-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;}
.bwa-org{display:flex;align-items:center;gap:10px;}
.bwa-org span{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--bwa-orange);}
.bwa .bwa-org img{width:120px;}

@container (max-width:1100px){
  .bwa-in{flex-wrap:wrap;gap:28px 32px;padding:40px 32px;}
  .bwa-logo{width:180px;}
  .bwa-info{order:3;flex:1 1 100%;}
  .bwa-side{flex-direction:row;}
  .bwa-photo{order:4;flex:1 1 100%;width:100%;aspect-ratio:7/2;transform:none;}
}
@container (max-width:600px){
  .bwa-in{flex-direction:column;text-align:center;gap:20px;padding:32px 20px;}
  .bwa-info{order:0;}
  .bwa-photo{order:0;flex:0 0 auto;aspect-ratio:16/10;}
  .bwa-side{flex-direction:column;}
  .bwa-logo{width:170px;margin:0 auto;}
  .bwa h2.bwa-date{font-size:21px;}
  .bwa a.bwa-btn{white-space:normal;justify-content:center;}
}
@supports not (container-type:inline-size){
  @media (max-width:900px){
    .bwa-in{flex-direction:column;text-align:center;gap:20px;padding:32px 20px;}
    .bwa-logo{width:170px;margin:0 auto;}
    .bwa-photo{width:100%;aspect-ratio:16/10;transform:none;}
  }
}
`

export default function BarWeekBanner() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap"
      />
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="bwa">
        <div className="bwa-in">
          <a className="bwa-logo" href="https://asobares.org/barweekarmenia/" target="_blank" rel="noopener noreferrer">
            <img src="https://asobares.org/wp-content/uploads/2026/10/Logo.png" alt="Bar Week Armenia 2026" />
          </a>

          <div className="bwa-info">
            <p className="bwa-kicker">Bar Week Armenia 2026</p>
            <h2 className="bwa-date">Del 7 al 16 de Diciembre de 2026</h2>
            <p className="bwa-tags">Coctelería · Gastronomía · Música · Cultura</p>
            <div className="bwa-stats">
              <div className="bwa-stat bwa-stat--price">
                <svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                <b>Armenia, Quindío</b>
              </div>
            </div>
          </div>

          <div className="bwa-photo">
            <img loading="lazy" src="https://asobares.org/wp-content/uploads/2026/10/Brindis-soleado-en-la-terraza.jpg" alt="Brindis soleado en la terraza" />
          </div>

          <div className="bwa-side">
            <a className="bwa-btn" href="https://asobares.org/barweekarmenia/" target="_blank" rel="noopener noreferrer">
              Conoce Bar Week Armenia
              <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <div className="bwa-org">
              <span>Organiza</span>
              <a href="https://asobares.org/" target="_blank" rel="noopener noreferrer">
                <img src="https://asobares.org/wp-content/uploads/2026/05/Nuevo-logo-Asobares-Blanco-scaled.png" alt="Asobares - Asociación de Bares y Restaurantes de Colombia" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
