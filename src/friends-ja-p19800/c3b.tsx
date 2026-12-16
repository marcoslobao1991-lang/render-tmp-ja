// 25/11 TRANSIÇÃO PRA OFERTA (Marcos: "não fizemos uma boa transição pra oferta, nem microcompromisso nem ancoragem").
// Copy nova em ~/latam-friends/voz/novos.json (encaixada pelo pipeline.mjs): microcompromisso (Honestidad), custo de não agir (Custo),
// pilha antes do preço (Pilha) e a âncora despencando depois do avatar "compromiso" (Baixa).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, Tela, Slot, Pop, Reveal, Rotulo, Titulo } from "./tema";
import { ROXO, useAt, TK, Chip, Giga, Riscado, Cabeca, Meio, Painel, Item, VERM, CINZA } from "./kit";

// MICROCOMPROMISSO: 3 perguntas reais sobre a vida dele; cada uma vira uma cena que ele reconhece.
const Anos: React.FC<{ d: number }> = ({ d }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
    {["2022年", "2023年", "2024年", "2025年", "2026年"].map((a, i) => (
      <Pop key={a} d={d + i * 5} from={0.85}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30, fontFamily: FONTE.tit, fontWeight: 800, whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 84, color: CINZA, letterSpacing: -3 }}>{a}</span>
          <Riscado d={d + i * 5 + 10} h={12}><span style={{ fontSize: 84, color: "var(--tx)", letterSpacing: -3 }}>「今年こそ」</span></Riscado>
        </div>
      </Pop>
    ))}
  </div>
);
const SerieEsp: React.FC<{ volta: number }> = ({ volta }) => {
  const f = useCurrentFrame();
  const es = f >= volta;
  return (
    <Painel w={960} pad={40}>
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        <div style={{ width: 230, height: 345, borderRadius: 18, overflow: "hidden", flex: "0 0 230px" }}><Img src={staticFile("img/poster-friends.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 66, color: "var(--tx)", letterSpacing: -2 }}>フレンズ</div>
          <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,.14)", margin: "26px 0 12px", overflow: "hidden" }}><div style={{ width: "45%", height: "100%", background: VERM }} /></div>
          <div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 40, color: CINZA }}>10:00 / 22:00</div>
          <div style={{ marginTop: 30, fontFamily: FONTE.sans, fontWeight: 700, fontSize: 40, color: "var(--tx2)" }}>字幕</div>
          <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
            <Chip size={44} cor={es ? CINZA : "#fff"} fundo={es ? "transparent" : ROXO} borda={es ? CINZA : ROXO}>英語</Chip>
            <Chip size={44} cor={es ? "#fff" : CINZA} fundo={es ? VERM : "transparent"} borda={es ? VERM : CINZA}>日本語</Chip>
          </div>
        </div>
      </div>
    </Painel>
  );
};
const YesYes: React.FC<{ d: number; yes: number }> = ({ d, yes }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 960 }}>
      <Pop d={d} from={0.85} style={{ alignSelf: "flex-start" }}>
        <div style={{ maxWidth: 780, background: "#2A2C33", borderRadius: "40px 40px 40px 10px", padding: "34px 42px", fontFamily: FONTE.sans, fontWeight: 600, fontSize: 52, lineHeight: 1.2, color: "#fff", filter: "blur(5px)" }}>So tell me about your last project and how you handled the pressure?</div>
      </Pop>
      <Rotulo cor={CINZA} size={34} style={{ textAlign: "left" }}>面接 · 空港 · 会議</Rotulo>
      {f >= yes && <Pop d={yes} from={0.8} style={{ alignSelf: "flex-end" }}>
        <div style={{ background: ROXO, borderRadius: "40px 40px 10px 40px", padding: "30px 46px", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 72, color: "#fff" }}>イエス、イエス…</div>
      </Pop>}
    </div>
  );
};
export const Honestidad: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const q1 = at("今年こそ英語をやるぞ"), q3 = at("もし明日、面接や");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="心のなかで答えてください" top={150}>
        <Slot itens={[
          [0, <TK t="正直に *答えてください*" d={0} size={120} />],
          [at("このなかにひとつでも"), <Titulo size={108}>胸が<span style={{ color: VERM }}>チクッと</span>しましたか？</Titulo>],
          [at("ここから先は"), <Titulo size={108}><span style={{ color: VERM }}>あなたのため</span>の話です</Titulo>],
        ]} />
      </Cabeca>
      <Meio top={600}>
        <Slot itens={[
          [q1, <Anos d={q1 + 4} />],
          [at("ドラマを英語字幕に"), <SerieEsp volta={at("日本語字幕に戻した")} />],
          [q3, <YesYes d={q3 + 4} yes={at("イエス、イエスと")} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// ANCORAGEM NO CUSTO DE NÃO AGIR: a "factura" do que ele já perdeu por não falar inglês.
const LINHAS: [string, string, string][] = [["「英語必須」の求人", "応募すらしなかった", "英語必須と書いてあって"], ["昇進", "ほかの人のものに", "ほかの人のものになった"], ["旅行", "誰かに頼るしかなかった", "コーヒーひとつ頼むのにも"]];
export const Custo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const tot = at("これは、どんなスクール");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="これまでの損" top={150}>
        <TK t="英語が話せない *ことの代償*" d={0} size={116} />
      </Cabeca>
      <Meio top={560}>
        <Painel w={980} pad={56}>
          <Rotulo cor={CINZA} size={34} style={{ textAlign: "left" }}>英語が話せないと</Rotulo>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 20 }}>
            {LINHAS.map(([rot, val, frase]) => (
              <Reveal key={rot} d={at(frase)}>
                <div style={{ padding: "30px 0", borderBottom: "2px dashed rgba(255,255,255,.18)" }}>
                  <div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 56, color: "var(--tx)" }}>{rot}</div>
                  <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 48, color: VERM, marginTop: 6 }}>{val}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Pop d={tot} from={0.85}>
            <div style={{ marginTop: 36 }}>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 60, color: "var(--tx)" }}>合計</div>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 76, color: VERM, letterSpacing: -2, lineHeight: 1.05 }}>どんなスクールよりも高い</div>
            </div>
          </Pop>
        </Painel>
      </Meio>
    </Tela>
  );
};

// PILHA ANTES DO PREÇO (stack do Brunson): cada item entra com check NA palavra; o preço só vem depois.
export const Pilha: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const series = at("フレンズ、ハーパーボーイズ");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="受け取るもの" top={150}>
        <TK t="あなたが *手にするもの*" d={0} size={112} />
      </Cabeca>
      <Meio top={480} style={{ gap: 22 }}>
        <Item d={at("集中トレーニングのメソッド")} size={52}>集中トレーニングのメソッド</Item>
        <Item d={series} size={52}>ドラマ3作品の全シーズン</Item>
        <Pop d={series + 6} from={0.85}>
          <div style={{ display: "flex", gap: 20 }}>
            {["friends", "tahm", "himym"].map((p, i) => <div key={p} style={{ width: 190, height: 285, borderRadius: 18, overflow: "hidden", boxShadow: "0 24px 50px -22px rgba(0,0,0,.6)", transform: `rotate(${(i - 1) * 2}deg)` }}><Img src={staticFile(`img/poster-${p}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>)}
          </div>
        </Pop>
        <Item d={at("AIを使った発音")} size={52}>AIを使った発音エリア</Item>
        <Item d={at("英語と日本語の台本")} size={52}>英語と日本語の台本</Item>
        <Item d={at("音声。そして、耳")} size={52}>トレーニング用の音声</Item>
        <Item d={at("そして、耳から始まって")} size={52}>3つのフェーズ：耳から英語漬けまで</Item>
      </Meio>
    </Tela>
  );
};

// depois do avatar "nuestro compromiso fue otro": a âncora despenca (3 mil → 1.500); o preço vem na cena seguinte.
export const Baixa: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nao15 = at("10万円でもありません");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="最初の日からの約束" top={150}>
        <Slot itens={[
          [0, <Titulo size={104}>今日払うのは<span style={{ color: VERM }}>これではない</span></Titulo>],
          [at("私たちは、まったく違う"), <Titulo size={104}><span style={{ color: VERM }}>まったく違う</span>やり方</Titulo>],
        ]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 50 }}>
        <Pop d={0} from={0.85}><Giga size={170} cor={CINZA} style={{ whiteSpace: "nowrap" }}><Riscado d={at("20万円では")} h={22}>200,000円</Riscado></Giga></Pop>
        <Pop d={nao15} from={0.8}><Giga size={150} cor={CINZA} style={{ whiteSpace: "nowrap" }}><Riscado d={nao15 + 8} h={20}>100,000円</Riscado></Giga></Pop>
      </Meio>
    </Tela>
  );
};
