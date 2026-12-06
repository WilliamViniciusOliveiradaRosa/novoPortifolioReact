
import eu from './assets/eu.jpg'
import logo from './assets/logo.png'
import './App.css'

import Continuacao from './components/Continuacao'
import VideoCarousel from './components/VideoCarrocel'

function App() {
  return (
    <main className="min-h-screen bg-[#09070f] text-white">

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#09070f]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#home">
            <img
              src={logo}
              alt="Logo"
              className="h-12 w-auto object-contain"
            />
          </a>

          <ul className="hidden items-center gap-10 text-sm font-medium text-gray-300 md:flex">
            <li>
              <a href="#home" className="transition hover:text-violet-400">
                Início
              </a>
            </li>
            <li>
              <a href="#reels" className="transition hover:text-violet-400">
                Reels
              </a>
            </li>
            <li>
              <a href="#sobre" className="transition hover:text-violet-400">
                Sobre
              </a>
            </li>
            <li>
              <a href="#contato" className="transition hover:text-violet-400">
                Contato
              </a>
            </li>
          </ul>

          <a
            href="#contato"
            className="rounded-full border border-violet-500 px-5 py-2 text-sm text-violet-300 transition hover:bg-violet-600 hover:text-white"
          >
            Vamos conversar
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28"
      >
        {/* Background decorativo */}
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-700/20 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

          {/* Texto */}
          <div className="order-2 md:order-1">

            <span className="mb-6 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              ✦ Bem-vindo ao meu portfólio
            </span>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Criatividade
              <br />
              que se transforma
              <br />
              em{' '}
              <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
                experiência.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-relaxed text-gray-400">
              Um espaço para apresentar meus projetos, ideias,
              conteúdos e tudo aquilo que desenvolvo com criatividade
              e dedicação.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#reels"
                className="rounded-full bg-violet-600 px-8 py-4 font-semibold shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:bg-violet-500"
              >
                Conheça meus projetos ↗
              </a>

              <a
                href="#sobre"
                className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:border-violet-400 hover:text-violet-300"
              >
                Saiba mais
              </a>

            </div>

            <div className="mt-14 flex gap-10 border-t border-white/10 pt-8">
              <div>
                <p className="text-2xl font-bold text-violet-400">+</p>
                <p className="mt-1 text-sm text-gray-500">Criatividade</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-violet-400">∞</p>
                <p className="mt-1 text-sm text-gray-500">Possibilidades</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-violet-400">✦</p>
                <p className="mt-1 text-sm text-gray-500">Projetos</p>
              </div>
            </div>
          </div>

          {/* Foto */}
          <div className="order-1 flex justify-center md:order-2">
            <div className="relative">

              <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-violet-600 to-purple-900 opacity-30 blur-2xl" />

              <div className="relative overflow-hidden rounded-[32px] border border-violet-400/30 bg-[#171020] p-3">
                <img
                  src={eu}
                  alt="Minha foto"
                  className="h-[420px] w-[320px] rounded-[24px] object-cover md:h-[550px] md:w-[420px]"
                />
              </div>

              <div className="absolute -bottom-6 -left-8 rounded-2xl border border-white/10 bg-[#171020] p-4 shadow-xl">
                <p className="text-sm text-gray-400">Bem-vindo!</p>
                <p className="font-bold text-violet-300">
                  Meu universo criativo ✦
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* REELS */}
      <section
        id="reels"
        className="relative overflow-hidden border-t border-white/10 bg-[#100b19] px-6 py-24"
      >

        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-violet-700/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                Conteúdo em destaque
              </span>

              <h2 className="mt-4 text-4xl font-bold md:text-6xl">
                Meus <span className="text-violet-400">Reels.</span>
              </h2>

              <p className="mt-4 max-w-xl text-gray-400">
                Confira alguns dos conteúdos e vídeos que fazem parte
                do meu trabalho.
              </p>
            </div>

            <div className="rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-3 text-sm text-violet-300">
              ▶ Vídeos em destaque
            </div>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl md:p-8">
            <VideoCarousel />
          </div>

        </div>
      </section>

      {/* CONTINUAÇÃO DO PROJETO */}
      <div id="sobre">
        <Continuacao />
      </div>

      {/* FOOTER */}
      <footer
        id="contato"
        className="border-t border-white/10 bg-[#09070f] px-6 py-10"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

          <img
            src={logo}
            alt="Logo"
            className="h-14 w-auto object-contain"
          />

          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} - Todos os direitos reservados.
          </p>

          <a
            href="#home"
            className="text-sm text-violet-400 transition hover:text-violet-300"
          >
            Voltar ao topo ↑
          </a>

        </div>
      </footer>

    </main>
  )
}

export default App
