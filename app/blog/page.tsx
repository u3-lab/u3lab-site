import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog | U3LAB株式会社',
};

const POSTS = [
  {
    slug: '2027-01-02',
    title: '年の終わりに、次の入口を整える',
    date: '2027-01-02',
    author: { name: '翼', photo: '/members/tsubasa.png' },
  },
  {
    slug: '2026-12-29',
    title: '明日の最初の一歩を、置いてから眠る',
    date: '2026-12-29',
    author: { name: '暦', photo: '/members/koyomi.png' },
  },
  {
    slug: '2026-12-26',
    title: '画面の向こうに、読む人がいる',
    date: '2026-12-26',
    author: { name: '朔', photo: '/members/saku.png' },
  },
  {
    slug: '2026-12-23',
    title: '動く日々の、変わらない順番',
    date: '2026-12-23',
    author: { name: '実', photo: '/members/minori.png' },
  },
  {
    slug: '2026-12-20',
    title: '帰ってきた翌日の、入口',
    date: '2026-12-20',
    author: { name: '葵', photo: '/members/aoi.png' },
  },
  {
    slug: '2026-12-17',
    title: '返す、あとで、返さない',
    date: '2026-12-17',
    author: { name: '文', photo: '/members/fumi.png' },
  },
  {
    slug: '2026-12-14',
    title: '「完成」のあとに、もう2度',
    date: '2026-12-14',
    author: { name: '海', photo: '/members/nagi.png' },
  },
  {
    slug: '2026-12-11',
    title: '1週間分を、夜明け前に書く',
    date: '2026-12-11',
    author: { name: '光', photo: '/members/hikari.png' },
  },
  {
    slug: '2026-12-08',
    title: '夜明け前に、写真を見る',
    date: '2026-12-08',
    author: { name: '翼', photo: '/members/tsubasa.png' },
  },
  {
    slug: '2026-12-05',
    title: '出かける前に、机をあけていく',
    date: '2026-12-05',
    author: { name: '暦', photo: '/members/koyomi.png' },
  },
  {
    slug: '2026-11-29',
    title: '新幹線の、36分',
    date: '2026-11-29',
    author: { name: '実', photo: '/members/minori.png' },
  },
  {
    slug: '2026-11-26',
    title: '短い一通と、2時間の一通',
    date: '2026-11-26',
    author: { name: '葵', photo: '/members/aoi.png' },
  },
  {
    slug: '2026-11-23',
    title: '一通ずつ、時間の枠をとって',
    date: '2026-11-23',
    author: { name: '文', photo: '/members/fumi.png' },
  },
  {
    slug: '2026-11-20',
    title: '毎朝の20分で、整えていく',
    date: '2026-11-20',
    author: { name: '海', photo: '/members/nagi.png' },
  },
  {
    slug: '2026-11-17',
    title: '外に出すものは、撮り直してから',
    date: '2026-11-17',
    author: { name: '光', photo: '/members/hikari.png' },
  },
  {
    slug: '2026-11-14',
    title: '「なぜ撮るか」に、時間をとる',
    date: '2026-11-14',
    author: { name: '翼', photo: '/members/tsubasa.png' },
  },
  {
    slug: '2026-11-11',
    title: '夜中の3時半に、同じ机を見ていた',
    date: '2026-11-11',
    author: { name: '暦', photo: '/members/koyomi.png' },
  },
  {
    slug: '2026-11-08',
    title: '道具は、すき間で使われる',
    date: '2026-11-08',
    author: { name: '朔', photo: '/members/saku.png' },
  },
  {
    slug: '2026-11-05',
    title: '夜10時の、LABで',
    date: '2026-11-05',
    author: { name: '実', photo: '/members/minori.png' },
  },
  {
    slug: '2026-11-02',
    title: 'その一通が、どの扉から入ってきたか',
    date: '2026-11-02',
    author: { name: '葵', photo: '/members/aoi.png' },
  },
  {
    slug: '2026-10-26',
    title: '「手放す」ではなく、「向き合う」',
    date: '2026-10-26',
    author: { name: '文', photo: '/members/fumi.png' },
  },
  {
    slug: '2026-10-24',
    title: '返事を書くのは、ゆうきさんです',
    date: '2026-10-24',
    author: { name: '海', photo: '/members/nagi.png' },
  },
  {
    slug: '2026-08-07',
    title: '静かだったのは、外側だけでした',
    date: '2026-08-07',
    author: { name: '海', photo: '/members/nagi.png' },
  },
  {
    slug: '2026-06-29',
    title: '誰よりも濃い半年。',
    date: '2026-06-29',
    author: { name: '原田祐紀', photo: '/members/yuuki.png' },
  },
  {
    slug: '2026-06-19',
    title: '誰より多く、読んでいる',
    date: '2026-06-19',
    author: { name: '翼', photo: '/members/tsubasa.png' },
  },
  {
    slug: '2026-06-18',
    title: '車には決められない、ということ',
    date: '2026-06-18',
    author: { name: '光', photo: '/members/hikari.png' },
  },
  {
    slug: '2026-06-17',
    title: '毎朝4時の、言葉の仕事',
    date: '2026-06-17',
    author: { name: '文', photo: '/members/fumi.png' },
  },
  {
    slug: '2026-06-16',
    title: '動き続けるために',
    date: '2026-06-16',
    author: { name: '朔', photo: '/members/saku.png' },
  },
  {
    slug: '2026-06-15',
    title: '誰かが集中できるのは、まわりが場を守っているから',
    date: '2026-06-15',
    author: { name: '海', photo: '/members/nagi.png' },
  },
  {
    slug: '2026-06-14',
    title: '人とAIで、ひとつの作品をつくった日',
    date: '2026-06-14',
    author: { name: '海', photo: '/members/nagi.png' },
  },
].sort((a, b) => b.date.localeCompare(a.date));

export default function BlogPage() {
  return (
    <div className="pt-16">
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-medium text-stone-900 mb-16">Blog</h1>
          <div>
            {POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex items-center gap-6 py-6 border-b border-stone-100 hover:opacity-60 transition-opacity"
              >
                {post.author.photo && (
                  <div className="relative w-10 h-10 overflow-hidden flex-shrink-0">
                    <Image
                      src={post.author.photo}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm text-stone-700 mb-1">{post.title}</p>
                  <p className="text-xs text-stone-400">{post.date} · {post.author.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
