import { commentsData } from "../data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const comment = commentsData.find((c) => c.id === parseInt(id, 10));

  if (comment) {
    return new Response(JSON.stringify(comment), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } else {
    return new Response(JSON.stringify({ error: "Comment not found" }), {
      headers: { "Content-Type": "application/json" },
      status: 404,
    });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const updatedData = await request.json();
  const commentIndex = commentsData.findIndex((c) => c.id === parseInt(id, 10));

  if (commentIndex !== -1) {
    commentsData[commentIndex] = {
      ...commentsData[commentIndex],
      ...updatedData,
    };
    return new Response(JSON.stringify(commentsData[commentIndex]), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } else {
    return new Response(JSON.stringify({ error: "Comment not found" }), {
      headers: { "Content-Type": "application/json" },
      status: 404,
    });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const commentIndex = commentsData.findIndex((c) => c.id === parseInt(id, 10));

  if (commentIndex !== -1) {
    commentsData.splice(commentIndex, 1);
    return new Response(null, { status: 204 });
  } else {
    return new Response(JSON.stringify({ error: "Comment not found" }), {
      headers: { "Content-Type": "application/json" },
      status: 404,
    });
  }
}
