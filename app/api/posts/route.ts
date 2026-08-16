import { NextResponse } from "next/server";
import { createPost, deletePost, getAllPosts, updatePost } from "@/lib/blog";

export async function GET() {
  const posts = getAllPosts();
  return NextResponse.json({ success: true, posts });
}

export async function POST(req: Request) {
  const body = await req.json();

  if (!body.title || !body.content) {
    return NextResponse.json(
      { success: false, error: "Title and content are required." },
      { status: 400 }
    );
  }

  const post = createPost({
    title: body.title,
    excerpt: body.excerpt || "",
    content: body.content,
    coverImage: body.coverImage || undefined,
    published: Boolean(body.published),
  });

  return NextResponse.json({ success: true, post });
}

export async function PUT(req: Request) {
  const body = await req.json();

  if (!body.id || !body.title || !body.content) {
    return NextResponse.json(
      { success: false, error: "id, title and content are required." },
      { status: 400 }
    );
  }

  const post = updatePost(body.id, {
    title: body.title,
    excerpt: body.excerpt || "",
    content: body.content,
    coverImage: body.coverImage || undefined,
    published: Boolean(body.published),
  });

  if (!post) {
    return NextResponse.json(
      { success: false, error: "Post not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, post });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { success: false, error: "id is required." },
      { status: 400 }
    );
  }

  deletePost(id);
  return NextResponse.json({ success: true });
}
