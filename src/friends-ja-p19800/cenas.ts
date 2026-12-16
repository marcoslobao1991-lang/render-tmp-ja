// REGISTRO DE CENAS da VSL Friends JAPÃO (Yui). c(nome, frase que abre a cena, componente). A cena vai da sua frase até a frase da próxima.
// Frase = texto EXATO do roteiro em japonês (words.ts). 4 lotes: c1 lead+presentación · c2 la clase · c3 prueba+oferta · c4 garantías+cierre.
import React from "react";
import { t } from "./kit";
import * as A from "./c1";
import * as B from "./c2";
import * as D from "./c3";
import * as E from "./c4";
import * as T from "./c3b";
export type Cena = { nome: string; de: number; Comp: React.FC<{ de: number }> };
let ant = 0;
const c = (nome: string, frase: string | number, Comp: React.FC<{ de: number }>): Cena => { const de = typeof frase === "number" ? frase : t(frase, ant); ant = de; return { nome, de, Comp }; };
export const CENAS: Cena[] = [
  c("hook", 0, A.Hook),
  c("traducao", "しかも効果がある理由は", A.Traducao),
  c("repeticao", "同じシーンを繰り返すうちに耳が", A.Repeticao),
  c("embolado", "全部つながって速すぎる", A.Embolado),
  c("primeiroEp", "そして、人生で初めて、一話まるごと", A.PrimeiroEp),
  c("aulaEUA", "フルーエンシー・ルートには、対面の", A.AulaEUA),
  c("segundo", "だって、最初の一話を英語で", A.Segundo),
  c("dePrimeira", "そのうち同じ言葉が何度も", A.DePrimeira),
  c("operacional", "字幕なしで映画を観て", A.Operacional),
  c("metas", "だから、今度こそ英語を身につけたい", A.Metas),
  c("unica", "いろいろ試してきた私に", A.Unica),
  c("manuela", "はじめまして", A.Manuela),
  c("noventa", "コア英語力に100パーセント特化", A.Noventa),
  c("mundo", "今、フルーエンシー・ルートには世界中に", A.Mundo),
  c("dica", "英語を勉強したことがあるなら、フレンズ", B.Dica),
  c("series", "でも、本当に英語が話せる人の多くは", B.Series),
  c("cotidiano", "まず知ってほしいのは", B.Cotidiano),
  c("vocab", "SF映画や、特殊な話題", B.Vocab),
  c("quinhentas", "ポール・ネーションという", B.Quinhentas),
  c("calculadora", "そこで私は、フレンズの1シーズン分", B.Calculadora),
  c("mesmas", "しかも you、that", B.Mesmas),
  c("semSentido", "これがわかると、使いもしない", B.SemSentido),
  c("essencialTit", "それが、コア英語力です", B.EssencialTit),
  c("peso", "コア英語力でまずやるのは", B.Peso),
  c("jaConhece", "面白いのは、少しでも英語を", B.JaConhece),
  c("palavraDia", "そのやり方を、これからお見せしますね", B.PalavraDia),
  c("temTudo", "ここで、フレンズの出番です", B.TemTudo),
  c("tresTemp", "ドラマや映画で英語を身につけよう", B.TresTemp),
  c("funil", "ちょっと一緒に考えて", B.Funil),
  c("focado", "私はこれを、集中トレーニング", B.Focado),
  c("nitido", "これをやると、いくつかのこと", B.Nitido),
  c("segundaCena", "でも、いちばん面白いのは、二つ目", B.SegundaCena),
  c("metaEp", "そうやってシーンをひとつずつ", B.MetaEp),
  c("resultado", "最初の目標をクリアしたときに", B.Resultado),
  c("musico", "この集中トレーニングをいちばんよく", B.Musico),
  c("trechos", "しかも、曲全体を通しては", B.Trechos),
  c("vantagem", "ただ、ここでは耳の", B.Vantagem),
  c("confianca", "そして、コア英語は何度も", B.Confianca),
  c("cinco", "実際、今お話ししたことを五話", B.Cinco),
  c("risada", "フルーエンシー・ルートの生徒さんは、これを", B.Risada),
  c("escada5", "最初の一話がわかれば", B.Escada5),
  c("musico2", "これも、ミュージシャンとよく", B.Musico2),
  c("blocos", "集中トレーニングをする新しい一話", B.Blocos),
  c("centenas", "だから今、フルーエンシー・ルートでは", B.Centenas),
  c("exemplo", "何よりうれしいのは", D.Exemplo),
  c("honestidad", "先に進む前に", T.Honestidad), // 25/11 microcompromisso
  c("oQue", "ここまでの仕組みが", D.OQue),
  c("metaClara", "まず、ここにははっきりと", D.MetaClara),
  c("conteudo", "もちろん、これは始まり", D.Conteudo),
  c("appEntrega", "そのすべてが、フルーエンシー・ルート専用", D.AppEntrega),
  c("planoVoo", "これが、コア英語力までの", D.PlanoVoo),
  c("fala", "でも、それだけではありません。耳だけ", D.Fala),
  c("shadowing", "これを全部、シャドーイング", D.Shadowing),
  c("travados", "ここで、ひとつ言わせて", D.Travados),
  c("custo", "そして、英語が話せないことで", T.Custo), // 25/11 âncora: custo de não agir
  c("poderia", "本当のことを言うと", D.Poderia),
  c("pilha", "あなたが手にするものを", T.Pilha), // 25/11 pilha antes do preço
  c("baixa", "だから今日、あなたが払うのは", T.Baixa),
  c("preco", "今日は、フルーエンシー・ルートのトレーニングすべて", D.Preco),
  c("naoCurso", "ただ、ひとつだけ", D.NaoCurso),
  c("clique", "もう、下のボタンを", D.Clique),
  c("fases", "それでは、今フルーエンシー", D.Fases),
  c("fase1", "フェーズ1、耳の", D.Fase1),
  c("fase2", "フェーズ2、話す", D.Fase2),
  c("fase3", "フェーズ3、英語漬け", D.Fase3),
  c("acesso", "これが全部、フルーエンシー・ルートのアプリ", D.Acesso),
  c("coragem", "ここで、ほかではなかなか", E.Coragem),
  c("g7", "ひとつ目の保証", E.G7),
  c("semPergunta", "質問もなし", E.SemPergunta),
  c("g90", "でも、それだけではありません。あなたのリスク", E.G90),
  c("g90cond", "集中トレーニングに沿って、お渡し", E.G90cond),
  c("risco", "あなたが望む本当の成果を", E.Risco),
  c("recap", "まとめると、こうです", E.Recap),
  c("viraChave", "ひとつ、言わせてください", E.ViraChave),
  c("decisao", "決めるのは、あなたです", E.Decisao),
  c("pronto", "準備は全部できています", E.Pronto),
];
// PONTOS DE AVATAR (Marcos 24/11: no máx 5 s cada, menos de 1 min no total, escolhidos pelo impacto; lipsync gerado 1 vez).
// [nome, frase que abre, frase que fecha (fim da última palavra)] no texto do roteiro. Áudio separado: ~/latam-friends/voz/lipsync.mjs
export const AVATAR: [string, string, string][] = [
  ["hook", "海外ドラマ「フレンズ」で", "シンプルなコツがあります"],
  ["eua", "どこで通っていたと", "アメリカです"],
  ["manuela", "はじめまして、ユイ", "生きられない私ですが"],
  ["concentrado", "私はこれを、集中", "と呼んでいます"],
  ["reirse", "フルーエンシー・ルートの生徒さんは、これを", "笑い出してしまうんです"],
  ["compromiso", "でも、フルーエンシー・ルートが最初の日から", "別のことでした"],
  ["valor", "ここで、ほかではなかなか", "言わせてください"],
  ["decision", "決めるのは、あなたです", "決めるのは、あなたです"],
  ["adios", "以上です。それでは", "お会いしましょう"],
];
