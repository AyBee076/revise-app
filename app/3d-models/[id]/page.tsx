import React from "react";
import type { ModelDetailPageProps } from "@/app/types";
import { getModelById } from "@/app/lib/models";

export default async function ModelDetailPage({
  params,
}: ModelDetailPageProps) {
  const { id } = await params;
  const model = await getModelById(id);
  console.log(model);
  return <h1> The id of this model is {model.name}</h1>;
}
