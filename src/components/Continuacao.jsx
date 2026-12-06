
import React from 'react'

import William from '../assets/continuacao/william.png'
import Barba from '../assets/continuacao/barba.png'
import web04 from '../assets/continuacao/web04.png'
import web05 from '../assets/continuacao/web05.png'
import Web03 from '../assets/continuacao/web03.png'

import Whats from '../assets/continuacao/contato/whatsapp.png'
import Email from '../assets/continuacao/contato/mail.png'
import Facebook from '../assets/continuacao/contato/facebook.png'
import Instagram from '../assets/continuacao/contato/instagram.webp'
import Youtube from '../assets/continuacao/contato/youtube.png'
import Tiktok from '../assets/continuacao/contato/tiktok.png'
import Linkedin from '../assets/continuacao/contato/linkedin01.png'
import Github from '../assets/continuacao/contato/github-logo.png'

const habilidades = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Tailwind CSS',
  'PHP',
  'Laravel',
  'Node.js',
  'React',
  'MySQL',
]

const projetos = [
  {
    nome: 'Blog - William',
    descricao:
      'Um espaço pessoal para praticar desenvolvimento front-end e evoluir na integração com o back-end.',
    imagem: web04,
    link: 'https://blog-william.vercel.app/',
    categoria: 'Desenvolvimento Web',
  },
  {
    nome: 'CyberLab Hub',
    descricao:
      'Ambiente de documentação e estudos sobre segurança digital, laboratórios e práticas de pentest.',
    imagem: Web03,
    link: 'https://vuln-lab01.vercel.app/',
    categoria: 'Cybersecurity',
  },
  {
    nome: 'Landing Page',
    descricao:
      'Projeto desenvolvido para explorar conceitos de design, organização visual e criação de páginas web.',
    imagem: web05,
    link: 'https://site-beat.vercel.app/',
    categoria: 'Web Design',
  },
]

const contatos = [
  { nome: 'WhatsApp', imagem: Whats, link: 'https://wa.me/5548988645017' },
  { nome: 'E-mail', imagem: Email, link: 'mailto:williamdeoliveira360@outlook.com' },
  { nome: 'LinkedIn', imagem: Linkedin, link: 'https://www.linkedin.com/in/william-vinicius-oliveira-da-rosa-6371b2173/' },
  { nome: 'YouTube', imagem: Youtube, link: 'https://www.youtube.com/@hackeroliver8074' },
  { nome: 'Instagram', imagem: Instagram, link: 'https://www.instagram.com/williamoliveira9638/' },
  { nome: 'Facebook', imagem: Facebook, link: 'https://www.facebook.com/profile.php?id=61580520103293' },
  { nome: 'TikTok', imagem: Tiktok, link: 'https://www.tiktok.com/@hackeroliver' },
  { nome: 'GitHub', imagem: Github, link: 'https://github.com/WilliamViniciusOliveiradaRosa' },
]

function Continuacao() {
  return (
    <main className="bg-[#09070f] text-white">

      {/* APRESENTAÇÃO */}
      <section className="relative overflow-hidden border-t border-white/10 px-6 py-24">

        <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-violet-700/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-violet-400">
              Conheça meu trabalho
            </span>

            <h2 className="mt-5 text-4xl font-bold md:text-6xl">
              Olá, eu sou <span className="text-violet-400">William.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
              Desenvolvedor Full Stack apaixonado por tecnologia,
              desenvolvimento web e criação de soluções digitais.
            </p>

            <a
              href="#projetos"
              className="mt-8 inline-block rounded-full bg-violet-600 px-8 py-4 font-semibold transition hover:-translate-y-1 hover:bg-violet-500"
            >
              Conheça meus projetos ↗
            </a>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-violet-600/30 blur-2xl" />

              <img
                src={William}
                alt="William"
                className="relative h-64 w-64 rounded-full border-4 border-violet-500/40 object-cover shadow-2xl md:h-80 md:w-80"
              />
            </div>
          </div>

        </div>
      </section>

      {/* SOBRE MIM */}
      <section className="border-t border-white/10 bg-[#100b19] px-6 py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-violet-700/20 blur-2xl" />

              <img
                src={Barba}
                alt="William - Sobre mim"
                className="relative h-[380px] w-full max-w-sm rounded-3xl border border-white/10 object-cover shadow-2xl"
              />
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              Minha trajetória
            </span>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Sobre <span className="text-violet-400">mim.</span>
            </h2>

            <p className="mt-8 text-lg leading-relaxed text-gray-400">
              Sou gaúcho e moro em Santa Catarina. Minha jornada
              na programação começou com estudos e muita curiosidade
              sobre tecnologia.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-400">
              Depois de um ano de curso, comecei a praticar de verdade
              e conheci o Laravel. Desde então, sigo desenvolvendo
              projetos, explorando novas ferramentas e buscando
              evoluir constantemente.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-400">
              Acredito que aprender programação é um processo contínuo.
              Por isso, procuro sempre transformar conhecimento em
              projetos reais.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                Full Stack
              </span>
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                Desenvolvimento Web
              </span>
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                Tecnologia
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* HABILIDADES */}
      <section className="border-t border-white/10 px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-violet-400">
              Conhecimentos
            </span>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Minhas <span className="text-violet-400">habilidades.</span>
            </h2>

            <p className="mt-5 text-gray-400">
              Tecnologias que utilizo nos meus estudos e projetos.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">

            {habilidades.map((habilidade) => (
              <div
                key={habilidade}
                className="group rounded-2xl border border-white/10 bg-[#15101e] p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:bg-violet-600/10"
              >
                <div className="mb-3 text-2xl text-violet-400 transition group-hover:scale-110">
                  ✦
                </div>

                <p className="font-semibold text-gray-200">
                  {habilidade}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* PROJETOS */}
      <section
        id="projetos"
        className="border-t border-white/10 bg-[#100b19] px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-violet-400">
              Meu portfólio
            </span>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Projetos em <span className="text-violet-400">destaque.</span>
            </h2>

            <p className="mt-5 text-gray-400">
              Alguns trabalhos e experiências que desenvolvi.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {projetos.map((projeto) => (
              <article
                key={projeto.nome}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#171020] transition duration-300 hover:-translate-y-2 hover:border-violet-500/50"
              >

                <div className="overflow-hidden">
                  <img
                    src={projeto.imagem}
                    alt={projeto.nome}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">

                  <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                    {projeto.categoria}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold">
                    {projeto.nome}
                  </h3>

                  <p className="mt-4 flex-1 leading-relaxed text-gray-400">
                    {projeto.descricao}
                  </p>

                  <a
                    href={projeto.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 block rounded-xl border border-violet-500/40 px-5 py-3 text-center font-semibold text-violet-300 transition hover:bg-violet-600 hover:text-white"
                  >
                    Ver projeto ↗
                  </a>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="relative overflow-hidden border-t border-white/10 px-6 py-24"
      >

        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-700/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <span className="text-sm uppercase tracking-[0.3em] text-violet-400">
            Vamos conversar?
          </span>

          <h2 className="mt-5 text-4xl font-bold md:text-6xl">
            Entre em <span className="text-violet-400">contato.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            Tem alguma ideia, projeto ou oportunidade?
            Será um prazer conversar com você!
          </p>

          <a
            href="mailto:williamdeoliveira360@outlook.com"
            className="mt-8 inline-block rounded-full bg-violet-600 px-8 py-4 font-semibold transition hover:-translate-y-1 hover:bg-violet-500"
          >
            Enviar mensagem ↗
          </a>

          <div className="mt-16 flex flex-wrap justify-center gap-5">

            {contatos.map((contato) => (
              <a
                key={contato.nome}
                href={contato.link}
                target="_blank"
                rel="noopener noreferrer"
                title={contato.nome}
                aria-label={contato.nome}
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#171020] p-4 transition duration-300 hover:-translate-y-2 hover:border-violet-500 hover:bg-violet-600/20"
              >
                <img
                  src={contato.imagem}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </a>
            ))}

          </div>

        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-white/10 bg-[#07050b] px-6 py-8 text-center">

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} William Vinicius Oliveira da Rosa.
          Todos os direitos reservados.
        </p>

        <p className="mt-2 text-xs text-violet-400">
          Desenvolvido com dedicação e tecnologia.
        </p>

      </footer>

    </main>
  )
}

export default Continuacao
