import { Card, CardContent } from "@/components/ui/card";
import type { Comment } from "@/lib/clients/types";

export function CommentThread({ comments }: { comments: Comment[] }) {
  if (comments.length === 0) {
    return <p className="text-sm text-muted-foreground">Sin comentarios todavía.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {comments.map((comment) => (
        <Card key={comment.id}>
          <CardContent className="flex flex-col gap-1">
            <p className="text-sm">{comment.text}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(comment.createdAt).toLocaleString("es-ES")}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
