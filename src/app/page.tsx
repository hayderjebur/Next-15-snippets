import Link from 'next/link';
import { db } from '@/db';

export default async function Home() {
  const snippets = await db.snippet.findMany();

  const renderedSnippets = snippets.map((snippet) => {
    return (
      <Link
        href={`/snippets/${snippet.id}`}
        key={snippet.id}
        className='flex justify-between items-center border rounded p-3'
      >
        {snippet.title}
        <div>View</div>
      </Link>
    );
  });

  return <div>{renderedSnippets}</div>;
}
