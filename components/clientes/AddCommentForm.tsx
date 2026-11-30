"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";

const commentSchema = z.object({
  text: z.string().trim().min(1, "El comentario es obligatorio"),
});

type CommentValues = z.infer<typeof commentSchema>;

export function AddCommentForm({ onAdd }: { onAdd: (text: string) => void }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentValues>({ resolver: zodResolver(commentSchema) });

  function onSubmit(values: CommentValues) {
    onAdd(values.text);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <Field data-invalid={!!errors.text}>
        <FieldLabel htmlFor="comment-text">Comentario</FieldLabel>
        <Textarea id="comment-text" {...register("text")} />
        <FieldError errors={[errors.text]} />
      </Field>
      <Button type="submit" className="self-start">
        Comentar
      </Button>
    </form>
  );
}
