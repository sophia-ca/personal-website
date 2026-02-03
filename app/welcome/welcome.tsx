export function Welcome() {
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4">
          </div>
        </header>
        <div className="max-w-[300px] w-full space-y-6 px-4">
            <p className="leading-6 text-gray-700 dark:text-black-200 text-center">
              hi my name is sophia and this is my site!! wip
            </p>
            <a
          className="App-link"
          href="https://twitter.com/sopsoapu"
          target="_blank"
        >
          awesome link
        </a>
        <section>
          <Chiikawa />
        </section>

        </div>
      </div>
    </main>
  );
}

export function Chiikawa() {
  return (
    <img
      src="https://cdn.discordapp.com/emojis/1217054225486577694.webp?size=240"
      alt="chiikawa"
      />
  );
}
