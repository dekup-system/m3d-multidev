import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ScrollText, ShieldCheck } from "lucide-react";
import { LogoNavbar } from "@/components/brand/LogoNavbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Termos de Serviço — M3D Multidev Publisher | M3D Multidev",
  description:
    "Termos de Serviço do aplicativo M3D Multidev Publisher, ferramenta da M3D Multidev para publicação de conteúdo no TikTok pela API oficial de publicação de conteúdo.",
};

export default function TermosPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#FAFAFA] text-[#131316]">
      <header className="sticky top-0 z-50 border-b border-[#E4E4E7] bg-[#FAFAFA]/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <LogoNavbar href="/" />
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4E7] bg-white px-4 py-2 font-sans text-xs font-semibold text-[#131316] hover:border-[#008CDD] hover:text-[#008CDD]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#008CDD]" aria-hidden="true" />
            <span>Voltar ao Site</span>
          </Link>
        </div>
      </header>

      <main id="conteudo-principal" className="mx-auto max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E4E4E7] bg-white p-8 shadow-xs sm:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#008CDD]/25 bg-[#008CDD]/8 px-3.5 py-1 font-mono text-xs font-semibold text-[#008CDD] uppercase">
            <ScrollText className="h-3.5 w-3.5" aria-hidden="true" />
            Termos de Serviço · M3D Multidev Publisher
          </div>

          <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-[#131316] sm:text-4xl">
            Termos de Serviço — M3D Multidev Publisher
          </h1>

          <p className="mt-3 font-mono text-xs text-[#52525B]">
            Última atualização: Dezembro de 2026 · Aplicativo: M3D Multidev Publisher (integração
            com a API oficial de Publicação de Conteúdo do TikTok).
          </p>

          <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#52525B]">
            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">1. Aceitação e objeto</h2>
              <p className="mt-2">
                Estes Termos de Serviço regem o uso do <strong className="text-[#131316]">M3D
                Multidev Publisher</strong>, ferramenta operada pela M3D Multidev que auxilia
                titulares de contas do TikTok a preparar, revisar e enviar vídeos para suas
                próprias contas por meio da API oficial de Publicação de Conteúdo do TikTok
                (Content Posting API), incluindo envio como rascunho para a caixa de entrada
                do TikTok ou publicação direta quando disponível. Ao utilizar a ferramenta,
                você declara que leu e concorda com estes Termos.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">
                2. Elegibilidade e autorização
              </h2>
              <p className="mt-2">
                Você deve ser maior de idade e ser o titular da conta do TikTok utilizada ou
                possuir autorização expressa para gerenciá-la. Você se compromete a cumprir os
                Termos de Serviço, as Diretrizes Comunitárias e as diretrizes para
                desenvolvedores do TikTok, bem como a legislação aplicável.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">
                3. Conteúdo e responsabilidade do usuário
              </h2>
              <p className="mt-2">
                Você é o único responsável pelo conteúdo enviado — vídeos, títulos, descrições,
                hashtags e eventuais mídias geradas ou assistidas por inteligência artificial.
                Todo conteúdo deve ser revisado e aprovado por você antes do envio. Você se
                compromete a:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>respeitar direitos autorais, de imagem, privacidade e demais direitos de terceiros;</li>
                <li>declarar conteúdo gerado por IA quando exigido pelas regras do TikTok e pela legislação aplicável;</li>
                <li>não publicar conteúdo enganoso, abusivo, spam, com engajamento artificial ou que viole as diretrizes do TikTok.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">
                4. Integração com o TikTok
              </h2>
              <p className="mt-2">
                A ferramenta utiliza exclusivamente as APIs oficiais do TikTok. Ela não é
                afiliada, patrocinada ou endossada pelo TikTok. A disponibilidade da publicação
                depende das permissões concedidas pelo TikTok, da aprovação do aplicativo nas
                revisões da plataforma e das políticas e limites da API. A M3D Multidev não
                garante que o conteúdo será aprovado, distribuído ou permanecerá disponível: o
                TikTok pode remover conteúdo ou restringir contas conforme suas próprias regras.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">5. Privacidade</h2>
              <p className="mt-2">
                O tratamento de dados pessoais e de dados obtidos por meio da autorização da
                conta TikTok (como OpenID, nome de exibição e tokens de acesso) está descrito
                na nossa{" "}
                <Link href="/privacidade" className="font-semibold text-[#008CDD] underline">
                  Política de Privacidade
                </Link>
                . As senhas da conta TikTok não são acessadas nem armazenadas por nós.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">6. Uso aceitável</h2>
              <p className="mt-2">
                Você não pode usar a ferramenta para acessar contas sem autorização, contornar
                limites ou medidas de segurança do TikTok, automatizar engajamento falso,
                praticar spam ou qualquer atividade ilícita. A M3D Multidev pode suspender o
                acesso em caso de violação destes Termos ou das regras do TikTok.
              </p>
            </section>

            <section>
              <h2 className="flex items-center gap-2 font-sans text-lg font-bold text-[#131316]">
                <ShieldCheck className="h-4 w-4 text-[#008CDD]" aria-hidden="true" />
                7. Isenção e limitação de responsabilidade
              </h2>
              <p className="mt-2">
                A ferramenta é fornecida &quot;como está&quot;. A M3D Multidev adota esforços
                razoáveis para mantê-la disponível e segura, mas não se responsabiliza por
                indisponibilidades, mudanças ou decisões do TikTok, nem por danos indiretos,
                lucros cessantes ou perdas decorrentes do uso da integração, na máxima extensão
                permitida pela lei. Nada nestes Termos afasta direitos irrenunciáveis
                assegurados ao consumidor.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">
                8. Alterações e contato
              </h2>
              <p className="mt-2">
                Podemos atualizar estes Termos para refletir mudanças na ferramenta ou na
                legislação. A data da última atualização é indicada no topo desta página. Em caso
                de dúvidas, entre em contato pelo e-mail{" "}
                <a
                  href="mailto:suporte@m3dmultidev.com.br"
                  className="font-semibold text-[#008CDD] underline"
                >
                  suporte@m3dmultidev.com.br
                </a>
                . Estes Termos são regidos pelas leis da República Federativa do Brasil.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
