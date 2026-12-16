import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, FileText } from "lucide-react";
import { LogoNavbar } from "@/components/brand/LogoNavbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade e Conformidade LGPD | M3D Multidev",
  description:
    "Política de Privacidade e Proteção de Dados (LGPD) da M3D Multidev, incluindo o aplicativo M3D Multidev Publisher e a integração com o TikTok.",
};

export default function PrivacidadePage() {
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
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Conformidade LGPD · Lei nº 13.709/2018
          </div>

          <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-[#131316] sm:text-4xl">
            Política de Privacidade e Proteção de Dados
          </h1>

          <p className="mt-3 font-mono text-xs text-[#52525B]">
            Última atualização: Dezembro de 2026 · Aplicação: Site Institucional, Canal de
            Diagnóstico Técnico via WhatsApp Business e aplicativo M3D Multidev Publisher
            (integração com o TikTok) da M3D Multidev.
          </p>

          <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#52525B]">
            <section>
              <h2 className="flex items-center gap-2 font-sans text-lg font-bold text-[#131316]">
                <Lock className="h-4 w-4 text-[#008CDD]" aria-hidden="true" />
                1. Compromisso de Privacy by Design (Art. 46 da LGPD)
              </h2>
              <p className="mt-2">
                A <strong className="text-[#131316]">M3D Multidev</strong> adota o princípio de
                minimização de dados desde a concepção de seus sistemas e de seu próprio
                site institucional. Este site não exige o preenchimento de formulários com
                dados pessoais sensíveis para que você compreenda nossa arquitetura ou
                inicie contato técnico.
              </p>
            </section>

            <section>
              <h2 className="flex items-center gap-2 font-sans text-lg font-bold text-[#131316]">
                <FileText className="h-4 w-4 text-[#008CDD]" aria-hidden="true" />
                2. Telemetria Não-PII (GA4 / Google Tag Manager)
              </h2>
              <p className="mt-2">
                Quando você utiliza nosso micro-qualificador de escopo (plataformas Windows,
                Android ou Web, natureza do projeto e prazo alvo), registramos em nossa
                camada de telemetria (<code className="font-mono text-[#0A2540]">dataLayer</code>)
                exclusivamente metadados técnicos agregados e anônimos:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6 font-mono text-xs text-[#131316]">
                <li>origin_section (seção da página onde ocorreu o clique)</li>
                <li>selected_platforms (plataformas técnicas selecionadas)</li>
                <li>project_scope (novo sistema, modernização ou integração)</li>
                <li>utm_source / utm_medium / utm_campaign (atribuição de campanha)</li>
              </ul>
              <p className="mt-2">
                Nenhum nome, CPF, e-mail, número de telefone ou conteúdo digitado é
                capturado ou enviado para ferramentas de analytics antes do redirecionamento
                voluntário ao WhatsApp.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">
                3. Atendimento via WhatsApp Business e Consentimento
              </h2>
              <p className="mt-2">
                Ao clicar voluntariamente nos botões de contato via WhatsApp, você é
                direcionado ao aplicativo oficial do WhatsApp com uma mensagem técnica
                pré-preenchida que você pode revisar ou editar antes de enviar. Os dados de
                contato compartilhados nessa conversa são utilizados estritamente para:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>
                  Realizar o diagnóstico de engenharia e elaborar propostas técnicas/comerciais
                  (execução de procedimentos preliminares a contrato — Art. 7º, V da LGPD);
                </li>
                <li>
                  Formalizar Acordos de Confidencialidade (NDA) antes do compartilhamento de
                  especificações sensíveis;
                </li>
                <li>
                  <strong className="text-[#131316]">Garantia Anti-Spam:</strong> Nunca
                  incluímos seu número de telefone em listas de transmissão automatizadas ou
                  campanhas de marketing sem o seu consentimento livre, informado e
                  inequívoco.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">
                4. Direitos do Titular (Art. 18 da LGPD)
              </h2>
              <p className="mt-2">
                A qualquer momento, você pode solicitar a confirmação da existência de
                tratamento, acesso, correção ou eliminação de seus dados de contato de nosso
                registro comercial diretamente pelo nosso canal oficial de atendimento
                durante o horário comercial (Segunda a Sexta, das 08h30 às 18h00 BRT).
              </p>
            </section>

            <section>
              <h2 className="font-sans text-lg font-bold text-[#131316]">
                5. Aplicativo M3D Multidev Publisher — integração com o TikTok
              </h2>
              <p className="mt-2">
                Esta seção descreve o tratamento de dados quando você autoriza o aplicativo{" "}
                <strong className="text-[#131316]">M3D Multidev Publisher</strong> a publicar
                conteúdo na sua conta do TikTok por meio da API oficial de Publicação de
                Conteúdo do TikTok.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>
                  <strong className="text-[#131316]">Dados obtidos via TikTok:</strong>{" "}
                  identificador OpenID, nome de exibição/username, foto de perfil, escopos
                  autorizados, token de acesso e token de atualização, além de informações
                  fornecidas pelo TikTok necessárias para enviar o conteúdo e consultar o
                  status da publicação.
                </li>
                <li>
                  <strong className="text-[#131316]">Conteúdo enviado:</strong> vídeos,
                  título/descrição e hashtags que você revisar e aprovar antes do envio.
                </li>
                <li>
                  <strong className="text-[#131316]">Finalidade:</strong> autenticar sua conta,
                  enviar o conteúdo que você autorizou à sua própria conta no TikTok (como
                  rascunho na caixa de entrada ou publicação direta, conforme a opção
                  escolhida) e consultar o status do envio. Não usamos esses dados para
                  publicidade e não vendemos nem compartilhamos com terceiros, exceto com o
                  próprio TikTok para executar a publicação.
                </li>
                <li>
                  <strong className="text-[#131316]">Armazenamento e segurança:</strong> os
                  tokens de acesso e atualização ficam armazenados em ambiente restrito no
                  servidor da M3D Multidev, com acesso limitado a pessoas autorizadas, e são
                  usados exclusivamente para a integração com o TikTok. Não acessamos nem
                  armazenamos a senha da sua conta TikTok.
                </li>
                <li>
                  <strong className="text-[#131316]">Retenção e exclusão:</strong> mantemos os
                  tokens até que você revogue o acesso do aplicativo no TikTok (Configurações
                  → Segurança e permissões → Apps autorizados) ou solicite a exclusão pelo
                  e-mail indicado abaixo. Nesses casos, removemos os tokens e dados associados
                  em até 30 dias.
                </li>
                <li>
                  <strong className="text-[#131316]">Base legal e direitos (LGPD):</strong> o
                  tratamento se baseia no seu consentimento e na execução do serviço
                  solicitado. Você pode solicitar confirmação de tratamento, acesso, correção,
                  portabilidade ou eliminação dos dados pelo e-mail{" "}
                  <a
                    href="mailto:suporte@m3dmultidev.com.br"
                    className="font-semibold text-[#008CDD] underline"
                  >
                    suporte@m3dmultidev.com.br
                  </a>
                  .
                </li>
                <li>
                  O uso do TikTok também está sujeito à Política de Privacidade e aos Termos do
                  TikTok, disponíveis nos sites oficiais da plataforma. Consulte também os
                  nossos{" "}
                  <Link href="/termos" className="font-semibold text-[#008CDD] underline">
                    Termos de Serviço
                  </Link>
                  .
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
