import React from 'react'
import Footer from '../Components/Footer'
import clg from '../assets/clg.png'

const studyYears = [
  {
    title: 'YEAR 1',
    semesters: [
      {
        title: 'Semester 1',
        url: 'https://onedrive.live.com/?id=%2Fpersonal%2F03e6bcb2b2732000%2FDocuments%2FDesktop%2F2nd%20semester&listurl=%2Fpersonal%2F03e6bcb2b2732000%2FDocuments&e=30dZhg&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8wM2U2YmNiMmIyNzMyMDAwL0lnQURLUTE4bk9pY1E0eFdBUl9mTTBDVkFaWnlRZUJ5d3gtbmJkZDNjNUQzUVp3P2U9MzBkWmhn&ga=1',
      },
      {
        title: 'Semester 2',
        url: 'https://onedrive.live.com/?id=%2Fpersonal%2F03e6bcb2b2732000%2FDocuments%2FDesktop%2F2nd%20semester&listurl=%2Fpersonal%2F03e6bcb2b2732000%2FDocuments&e=30dZhg&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8wM2U2YmNiMmIyNzMyMDAwL0lnQURLUTE4bk9pY1E0eFdBUl9mTTBDVkFaWnlRZUJ5d3gtbmJkZDNjNUQzUVp3P2U9MzBkWmhn&ga=1',
      },
    ],
  },
  {
    title: 'YEAR 2',
    semesters: [
      {
        title: 'Semester 3',
        url: 'https://drive.google.com/drive/folders/15wAACW6-hOcDe4eJjilUwu0OpnoVycAK',
      },
      {
        title: 'Semester 4',
        url: 'https://drive.google.com/drive/folders/1LE2jdb02xkIeO95042dgNWsjA9Mur8dd',
      },
    ],
  },
]

const Home = () => {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative flex min-h-[260px] items-center overflow-hidden bg-navy-dark text-white sm:min-h-[300px] dark:sm:min-h-[340px]">
        <img
          src={clg}
          alt="Ganga Institute of Technology and Management campus"
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-navy-dark/85 via-navy-dark/60 to-navy-dark/15 dark:from-[#05070c] dark:via-[#05070c]/85 dark:to-[#05070c]/25" />
        <div className="relative z-20 mx-auto w-full max-w-6xl px-6 py-10 sm:px-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-light">
            GITAM • BCA
          </p>
          <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Study smarter.
            <br />
            <span className="text-blue-light">Stress less.</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
            Welcome to your BCA Notes Hub. Simple, easy-to-read notes from
            professor lectures and class summaries.
          </p>
        </div>
      </section>
      <section className="flex-1 bg-page px-4 py-8 sm:py-9 dark:bg-[#05070c]">
        <div className="mb-5 h-[76px] w-full rounded-2xl bg-white text-center text-navy shadow-[0_0_14px_2px_rgba(15,30,61,0.20)] dark:mx-auto dark:max-w-[796px] dark:border dark:border-[#20304d] dark:bg-[#0b1020] dark:text-slate-100 dark:shadow-none">
          <h2 className="text-xl font-extrabold text-navy text-shadow-[1px_2px_2px_rgba(15,30,61,0.22)] dark:text-slate-100 sm:text-2xl">
            Choose your year and semester
          </h2>
          <p className="mt-1 text-xs text-muted text-navy text-shadow-[1px_2px_2px_rgba(15,30,61,0.22)] dark:text-slate-200 sm:text-sm">
            Pick a semester and start learning
          </p>
        </div>
        <div className="mx-auto max-w-3xl dark:max-w-[796px]">
          <div className="grid gap-5 sm:grid-cols-2">
            {studyYears.map(({ title, semesters }) => (
              <article
                key={title}
                className="rounded-xl border border-line bg-white p-4 shadow-[0_0_14px_2px_rgba(15,30,61,0.18)] dark:rounded-2xl dark:border-[#20304d] dark:bg-[#111a2e] dark:shadow-none"
              >
                <h3 className="mb-3 flex items-center justify-center gap-1.5 text-xs font-extrabold tracking-widest text-navy dark:text-blue-light">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-navy dark:bg-blue-light"
                  />
                  {title}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {semesters.map(({ title: semester, url }) => (
                    <a
                      key={semester}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg px-2 py-2.5 text-center text-xs font-bold text-navy shadow-[0_3px_7px_rgba(15,30,61,0.24)] transition hover:-translate-y-0.5 hover:bg-navy-dark hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy dark:flex dark:items-center dark:justify-between dark:rounded-xl dark:border dark:border-[#263b62] dark:bg-[#05070c] dark:px-4 dark:py-3 dark:text-slate-100 dark:shadow-none dark:hover:bg-[#111a2e]"
                    >
                      {semester}
                      <span aria-hidden="true" className="hidden text-blue-light dark:inline">
                        →
                      </span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default Home
