'use client';
import React from 'react';
import Comic, { ComicType } from './Comic';

export default function ComicClient({ comic }: { comic: ComicType }) {
  return <Comic comic={comic} />;
}