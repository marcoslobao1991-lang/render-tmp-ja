// LOTE 1 — LEAD + PRESENTAZIONE (VSL Friends ITÁLIA, Manuela). Base: Netflix Trick (mesma copy da /friends BR) com o kit Friends da BR2.
// Uma ideia por quadro; o que é dito em sequência TROCA no mesmo lugar. Frases de at() = texto EXATO do roteiro em italiano.
import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Chave, Visto, Seta, Conta, useLin, useP } from "./tema";
import { EsforcoEps, Mapa, pinosMundo, TK, Player, SubES, SubCola, useClipT, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Rosca, VERM, CINZA, CLIPS, ROXO, useAt } from "./kit";

// HOOK: a cena real de Friends já tocando no frame 0, legenda acendendo na fala
export const Hook: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c1", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="とてもシンプルなコツ" top={170} gap={10}>
        <TK t="フレンズで *英語*" d={0} size={110} />
      </Cabeca>
      <Meio top={470}><Player clip="c1" d={-1} w={1000} barra={tc / CLIPS.c1.dur} sub={<SubES clip="c1" tc={tc} size={48} />} /></Meio>
      <Meio top={1120}>
        <Slot itens={[
          [at("イヤホンひとつで"), <Clipe nome="fone" w={1000} h={520} rot="イヤホンひとつで" seg={3} pos="50% 30%" />],
          [at("一日のなかで何か別のこと"), <Clipe nome="bike" w={1000} h={520} rot="運動しながら" seg={3} />],
          [at("しながらできるんです"), <Clipe nome="dirigir" w={1000} h={520} rot="運転しながら" seg={4} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// la traduzione mentale si spegne
export const Traducao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const off = at("和訳がオフになって");
  const on = 1 - useLin(off, 7);
  const apagado = f >= off + 4;
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="効果がある理由" top={150}>
        <TK t="頭のなかの 和訳" d={0} size={104} />
        <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 14 }}>
          <Chave on={on} w={300} corOn={CINZA} />
          <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 64, letterSpacing: 6, color: apagado ? VERM : CINZA }}>{apagado ? "OFF" : "ON"}</div>
        </div>
      </Cabeca>
      <Meio top={720} style={{ gap: 0 }}>
        <Chip size={76} fundo="#15171C">it's just some guy</Chip>
        <div style={{ height: 300, position: "relative", width: 900, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ position: "absolute", left: 449, top: 12, width: 4, height: 276, background: apagado ? VERM : "var(--tr)" }} />
          <div style={{ position: "relative", opacity: apagado ? 0.35 : 1 }}>
            <Chip size={50} cor={CINZA} fundo="#0E1014" borda="var(--tr)"><Riscado d={off + 2}>まず日本語に訳す</Riscado></Chip>
          </div>
        </div>
        <Pop d={at("脳が英語をそのまま")}><Chip size={76} fundo={ROXO} borda={ROXO} cor="#fff">そのままわかる</Chip></Pop>
      </Meio>
      <Meio top={1480}><Reveal d={at("脳が英語をそのまま", de, true) - 22}><Sub size={58}>脳が英語を<span style={{ color: "var(--tx)", fontWeight: 800 }}>そのまま吸収</span></Sub></Reveal></Meio>
    </Tela>
  );
};

// la misma escena otra vez: el oído se afina
export const Repeticao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const fim = at("どんどん聞き取れるように", de, true);
  const claro = interpolate(f, [0, fim], [0, 1], { extrapolateRight: "clamp" });
  const { tc } = useClipT("c2", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="繰り返し" top={150}><TK t="同じシーンを *もう一度*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c2" w={1000} rep barra={tc / CLIPS.c2.dur} sub={<SubCola clip="c2" claro={claro} size={46} />} /></Meio>
      <Meio top={1190} style={{ gap: 26 }}>
        <Rotulo cor={CINZA} size={34}>耳が聞き取れる量</Rotulo>
        <Barra v={0.1 + claro * 0.86} w={900} h={34} leitura={false} />
        <Giga size={210}><Conta d={0} dur={fim} de={10} ate={96} sufixo="%" /></Giga>
      </Meio>
    </Tela>
  );
};

// el inglés enredado: todo pegado → se separa
export const Embolado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const some = at("すっと消える");
  const p = useP(some, 12);
  const corre = interpolate(f, [0, some], [60, -2300], { extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot={f < some ? "今、聞こえている英語" : "このコツのあと"} rotCor="#fff" top={150}>
        {f < some ? <TK t="全部 *モゴモゴ*" d={0} size={124} acento="#fff" /> : <Pop d={some}><Titulo size={124}>くっきり</Titulo></Pop>}
      </Cabeca>
      {f < some ? (
        <>
          <div style={{ position: "absolute", top: 640, left: corre, whiteSpace: "nowrap", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 210, letterSpacing: -10, color: "var(--tx)", filter: "blur(5px)" }}>theresnothingtotellitsjustsomeguyiworkwith</div>
          <Meio top={1010}><Slot itens={[[0, <Chip size={60} fundo="rgba(0,0,0,.4)">全部つながって</Chip>], [at("速すぎると感じて"), <Chip size={60} fundo="rgba(0,0,0,.4)">速すぎる</Chip>]]} /></Meio>
        </>
      ) : (
        <div style={{ position: "absolute", left: "50%", top: 600, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
          {["There's nothing", "to tell,", "it's just some guy", "I work with."].map((l, i) => {
            const q = interpolate(p, [i * 0.14, i * 0.14 + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={i} style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 104, letterSpacing: -4, lineHeight: 1.04, whiteSpace: "nowrap", color: "var(--tx)", opacity: q, transform: `translateX(${(1 - q) * -40}px)` }}>{l}</div>;
          })}
        </div>
      )}
    </Tela>
  );
};

// la primera meta: 1 episodio, 100 % en inglés, sin subtítulos
export const PrimeiroEp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const sem = at("字幕なしの英語で");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="最初の目標" top={150}><TK t="一話 まるごと *理解する*" d={0} size={112} /></Cabeca>
      <Meio top={500}>
        <Player clip="c0" ini={2} w={1000} tag="第1話" barra={null}>
          {f >= sem && <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", justifyContent: "center" }}><Pop d={sem}><Chip size={46} fundo="rgba(0,0,0,.72)" cor="#fff">字幕 OFF</Chip></Pop></div>}
        </Player>
      </Meio>
      <Meio top={1130} style={{ gap: 8 }}>
        <Pop d={at("100パーセント")}><Giga size={300}><Conta d={at("100パーセント")} dur={16} ate={100} sufixo="%" /></Giga></Pop>
        <Slot itens={[
          
          [sem, <Sub size={64}>字幕なしの英語で</Sub>],
          [at("何年もかかるのではなく"), <Sub size={72}><Riscado d={at("何年もかかるのではなく") + 18}>何年</Riscado>ではなく、<span style={{ color: VERM, fontWeight: 800 }}>何日</span></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// alumnos que dejaron las clases presenciales en Estados Unidos
export const AulaEUA: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const larga = at("その対面レッスンをやめて");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="生徒さんたち" top={150}>
        <Slot itens={[[0, <TK t="対面の *レッスン*" d={0} size={104} />], [at("アメリカです"), <Titulo size={108}>場所は<span style={{ color: VERM }}>アメリカ</span></Titulo>], [larga, <Titulo size={108}><Riscado d={larga + 3}>対面レッスン</Riscado></Titulo>]]} />
      </Cabeca>
      <Meio top={480}>
        <div style={{ position: "relative", filter: f >= larga + 6 ? "grayscale(1) brightness(.55)" : undefined }}>
          <Clipe nome="sala2" w={1000} h={600} seg={9} />
        </div>
      </Meio>
      <Meio top={1150} style={{ gap: 30 }}>
        {f >= larga && <Seta d={larga + 4} x1={540} y1={-50} x2={540} y2={20} curva={0} cor={VERM} />}
        <Pop d={at("これからお見せするこのコツ")}><div style={{ marginTop: 50 }}><Player clip="c1" w={640} tag="このコツ" barra={null} /></div></Pop>
      </Meio>
    </Tela>
  );
};

// el 2º episodio es más fácil
export const Segundo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const e2 = at("二話目でやったら");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="二話目では何が起こるか" top={130}>
        <Slot itens={[[0, <TK t="第1話： *全部が新しい*" d={0} size={96} />], [e2, <Titulo size={96}>第2話：<span style={{ color: VERM }}>もうほとんど知っている</span></Titulo>], [at("ずっとラクになります"), <Titulo size={104}>ずっと<span style={{ color: VERM }}>ラク</span></Titulo>], [at("本当に、ずっと"), <Titulo size={104}>ずっと、<span style={{ color: VERM }}>ずっと</span>ラク</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><EsforcoEps linhas={[{ d: 0, ep: "第1話", v: 1, rot: "大変" }, { d: e2, ep: "第2話", v: 0.42, rot: "ラク" }, { d: at("本当に、ずっと"), ep: "第3話", v: 0.16, rot: "ずっとラク" }]} /></Meio>
    </Tela>
  );
};

// entiendes a la primera → inglés operativo
export const DePrimeira: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const op = at("そうなったとき、あなたの英語は");
  const f = useCurrentFrame();
  return (
    <Tela fundo={f >= op ? FUNDO_QUENTE : FUNDO}>
      <Cabeca rot={f >= op ? "そうなったとき" : "同じ言葉が何度も出てくる"} rotCor={f >= op ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="一回で *全部わかる*" d={0} size={104} />], [op, <Titulo size={132}>もう使える英語</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><Player clip="c5" w={1000} tag="1回目" tagCor="rgba(0,0,0,.7)" barra={null} sub={<SubES clip="c5" tc={99} size={52} />} /></Meio>
      <Meio top={1230}><Pop d={at("一回聞いただけで")}><div style={{ display: "flex", alignItems: "center", gap: 26 }}><Visto d={at("一回聞いただけで") + 3} size={110} cor="#fff" grossura={16} /><Sub size={70} cor="#fff">全部わかった</Sub></div></Pop></Meio>
    </Tela>
  );
};

// lo que significa "operativo"
export const Operacional: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const dia = at("そうやって英語に浸かる");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="使える英語" top={150}><TK t="もうできること" d={0} size={112} /></Cabeca>
      <Meio top={470}>
        <Slot itens={[
          [0, <Clipe nome="tv" w={1000} h={760} rot="字幕なしで映画を観る" seg={3} />],
          [at("英語で会話をして"), <Clipe nome="ligacao" w={1000} h={760} rot="英語で会話をする" seg={3} />],
          [at("英語の本を読む"), <Clipe nome="estudo" w={1000} h={760} rot="英語の本を読む" seg={3} />],
        ]} />
      </Meio>
      <Meio top={1330} style={{ gap: 26 }}>
        <Reveal d={dia}><Sub size={62}><span style={{ color: VERM, fontWeight: 800 }}>毎日</span>、もっとスラスラに</Sub></Reveal>
        <Reveal d={dia}><Barra v={useLin(dia, 80) * 0.9 + 0.1} w={900} h={30} /></Reveal>
      </Meio>
    </Tela>
  );
};

// para qué quieres el inglés
export const Metas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const m = at("目標をひとつクリアする");
  const b = at("あるいは、面接に受かりたい");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="こう思っているなら" top={150}><TK t="今度こそ *英語を*" d={0} size={116} /></Cabeca>
      {f < b ? (
        <Meio top={640} style={{ gap: 60 }}>
          <Reveal d={m}><Sub size={60}>成長がはっきりわかる</Sub></Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            {[0, 1, 2, 3].map((i) => {
              const d = m + 8 + i * 14;
              const on = f >= d;
              return (
                <React.Fragment key={i}>
                  {i > 0 && <div style={{ width: 150, height: 8, background: on ? VERM : "var(--tr)" }} />}
                  <div style={{ width: 130, height: 130, borderRadius: "50%", border: `8px solid ${on ? VERM : "var(--tr)"}`, background: on ? VERM : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 56, color: on ? "#fff" : CINZA }}>{i + 1}</div>
                </React.Fragment>
              );
            })}
          </div>
          <Reveal d={m + 8}><Rotulo cor={CINZA} size={34}>目標をひとつずつクリア</Rotulo></Reveal>
        </Meio>
      ) : (
        <Meio top={470}>
          <Slot itens={[
            [b, <Clipe nome="entrevista" w={1000} h={760} rot="面接に受かる" seg={3} />],
            [at("外資系で働きたい"), <Clipe nome="ligacao" w={1000} h={760} rot="外資系で働く" seg={3} />],
            [at("海外で暮らしたい"), <Clipe nome="aviao2" w={1000} h={760} rot="海外で暮らす" seg={4} />],
          ]} />
        </Meio>
      )}
    </Tela>
  );
};

// lo único que funcionó (prueba: comentarios reales)
export const Unica: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nao = at("私だけではありません");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="いろいろ試してきたなかで" top={150}>
        <Slot itens={[[0, <TK t="唯一 *効いた方法*" d={0} size={110} />], [nao, <Titulo size={104}><span style={{ color: VERM }}>何千人</span>もの生徒さんも</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [0, <Giga size={170} style={{ lineHeight: 1.04 }}><span style={{ color: VERM }}>英語</span>が<br />話せる</Giga>],
          [nao + 6, <Coment user="alexandredantas89" likes={1} size={70} texto={<>私も同じやり方で身につけました！このやり方は<span style={{ color: "var(--tx)", fontWeight: 800 }}>とてもよく効きました。</span></>} />],
          [at("生徒さんもです"), <Coment user="celsorocha514" likes={4} size={70} texto={<>すばらしい。映画で覚えたことは<span style={{ color: "var(--tx)", fontWeight: 800 }}>一度も忘れていません。</span></>} />],
        ]} />
      </Meio>
      <Meio top={1610}><Reveal d={nao + 6}><Rotulo cor={CINZA} size={30}>実際のコメント · 日本語訳</Rotulo></Reveal></Meio>
      <Meio top={1215}><Mapa d={at("世界中の何千人") - 6} w={720} h={350} pinos={pinosMundo(at("世界中の何千人"), 5)} /></Meio>
    </Tela>
  );
};

// MANUELA — o começo da cena é AVATAR em tela cheia ("Piacere… dipendente dall'inglese"). Quando ele sai (Marcos 25/11: "crachá tá zoado, mais criativo"):
// TIPOGRAFIA EM MOVIMENTO: o nome se DIGITA gigante com cursor (como uma assinatura), "INSEGNANTE" cai como CARIMBO na palavra, e o logo da Fluency sobe.
export const Manuela: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prof = at("講師をしています");
  const fr = at("ここフルーエンシー・ルートで");
  const ini = Math.max(0, fr - 2);
  const nome = "ユイ";
  const n = Math.max(0, Math.min(nome.length, Math.floor((f - ini) * 0.4)));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const st = spring({ frame: f - prof, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
  const sl = spring({ frame: f - fr, fps, config: { damping: 16, stiffness: 140, mass: 0.7 } });
  const [l1, l2] = [nome.slice(0, Math.min(n, 7)), n > 8 ? nome.slice(8, n) : ""];
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <div style={{ position: "absolute", left: 80, right: 60, top: 470 }}>
        <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: "rgba(255,255,255,.7)", marginBottom: 18, opacity: f >= ini ? 1 : 0 }}>あなたの講師</div>
        <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 300, lineHeight: 1.1, letterSpacing: -4, color: "#fff" }}>
          {l1}{n <= 7 && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}<br />{l2}{n > 7 && n < nome.length && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}
        </div>
      </div>
      {f >= prof && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `rotate(-6deg) scale(${interpolate(st, [0, 1], [2.2, 1])})`, opacity: Math.min(1, st * 2), border: "10px solid #fff", borderRadius: 26, padding: "14px 46px 18px", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 124, letterSpacing: 6, color: "#fff", boxShadow: "0 30px 70px -20px rgba(0,0,0,.45)" }}>講師</div>
        </div>
      )}
      {f >= fr && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, transform: `translateY(${(1 - sl) * 80}px)`, opacity: sl }}>
          <Img src={staticFile("img/logo.png")} style={{ width: 120, height: 120 }} />
          <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: "#fff" }}>Fluency Route</div>
        </div>
      )}
    </Tela>
  );
};

// Fluency Route y el 90 %
export const Noventa: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const n = at("90パーセントで");
  const v = useLin(n, 24) * 0.9;
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="世界で初めてのスクール" rotCor="#fff" top={150}><TK t="コア英語力" d={0} size={120} acento="#fff" /></Cabeca>
      <Meio top={560}>
        <Rosca v={v} size={640} cor="#fff" grossura={54}>
          <Giga size={230} cor="#fff">{Math.round(v * 100)}%</Giga>
        </Rosca>
      </Meio>
      <Meio top={1280} style={{ gap: 14 }}>
        <Reveal d={at("会話やスピーチの")}><Sub size={64} cor="#fff">会話やスピーチで</Sub></Reveal>
        <Reveal d={at("いちばんよく話される")}><Sub size={64} cor="#fff"><span style={{ fontWeight: 800 }}>いちばんよく話される</span>英語</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// alumnos en todo el mundo (comentarios reales)
export const Mundo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="今のフルーエンシー・ルート" top={130}><TK t="生徒さんは *世界中に*" d={0} size={104} /></Cabeca>
      <Meio top={470}><Mapa d={0} pinos={pinosMundo(at("世界中に生徒さん") - 4, 6)} /></Meio>
      <Meio top={1130}>
        <Slot itens={[
          [at("ずっと行き詰まっていた"), <Coment user="cristina_b123santos" likes={4} size={62} texto={<>語学の身につけ方について、今まで見たなかで最高の動画。<span style={{ color: "var(--tx)", fontWeight: 800 }}>本当にそのとおり。</span></>} />],
          [at("そんな確かな変化を"), <Coment user="1claudiosilva" likes={3} size={62} texto={<>すばらしい動画！<span style={{ color: "var(--tx)", fontWeight: 800 }}>このやり方、気に入りました。</span>やってみます。</>} />],
        ]} />
      </Meio>
      <Meio top={1668}><Reveal d={at("ずっと行き詰まっていた")}><Rotulo cor={CINZA} size={30}>実際のコメント · 日本語訳</Rotulo></Reveal></Meio>
    </Tela>
  );
};
