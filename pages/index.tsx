import { GetStaticProps } from "next";
import Link from "next/link";
import { Post } from "@/types";
import { getAllPosts } from "@/lib/api";

interface Props {
  posts: Post[];
}

export default function Home({ posts }: Props) {
  return (
    <main>
      <h1>My Blog</h1>

      <nav>
        <Link href="/dashboard">Dashboard</Link><br/>
        <Link href="/about">About (SSG)</Link><br/>
        <Link href="/about-ssr">About SSR</Link>
      </nav>

      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>
              <h2>{post.title}</h2>
            </Link>
            <p>{post.readTime} min read</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const posts = await getAllPosts();

  return {
    props: { posts },
    revalidate: 60,
  };
};