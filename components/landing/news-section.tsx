import Image from "next/image"
import Link from "next/link"

const NEWS_ITEMS = [
  {
    id: 1,
    title: "Limited Package Flash Sale March 1st - March 10th",
    description: "Limited Package Flash Sale March 1st - March 10th",
    date: "3/1/2026",
    category: "event",
    image: "/images/news-sale.jpg",
  },
  {
    id: 2,
    title: "March Spend Promotion 2026",
    description: "March Spend Promotion 2026",
    date: "3/1/2026",
    category: "update",
    image: "/images/news-event.jpg",
  },
  {
    id: 3,
    title: "Patch Notes 02/26/2026",
    description: "Patch Notes 02/26/2026",
    date: "2/25/2026",
    category: "patch",
    image: "/images/news-patch.jpg",
  },
  {
    id: 4,
    title: "Kafra Shop Update - February 2026",
    description: "Kafra Shop Update - February 2026",
    date: "2/25/2026",
    category: "update",
    image: "/images/news-update.jpg",
  },
]

function getCategoryIcon(category: string) {
  switch (category) {
    case "event":
      return (
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-500" />
      )
    case "update":
      return (
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-500" />
      )
    case "patch":
      return (
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500" />
      )
    default:
      return (
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-zinc-500" />
      )
  }
}

export function NewsSection() {
  return (
    <section id="news" className="dark-panel mt-3 overflow-hidden">
      {/* Header bar */}
      <div className="section-header-bar flex items-center justify-between px-4 py-2">
        <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
          Latest News
        </span>
      </div>

      {/* News list */}
      <div className="divide-y divide-zinc-700/50">
        {NEWS_ITEMS.map((item) => (
          <div key={item.id} className="news-row flex items-start gap-4 px-4 py-3">
            {/* Thumbnail */}
            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border border-zinc-600/50">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                {getCategoryIcon(item.category)}
                <Link
                  href="#"
                  className="truncate text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300 hover:underline"
                >
                  {item.title}
                </Link>
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">{item.description}</p>
            </div>

            {/* Date & more */}
            <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
              <span className="text-xs text-zinc-500">{item.date}</span>
              <Link
                href="#"
                className="rounded border border-zinc-600 bg-zinc-700/60 px-2 py-0.5 text-[10px] text-zinc-400 transition-colors hover:border-zinc-500 hover:text-zinc-200"
              >
                +more
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
