export interface FileExtension {
  /** Extension in lower case, without the dot. */
  ext: string
  name: string
  category: string
  mimeTypes: string[]
  aliases: string[]
  summary: string
  /** Other formats or programs that use the same extension. */
  otherMeanings: string[]
  /** A human editor read the entry through. */
  reviewed: boolean
  reviewedAt: string | null
  /** Detailed guide on Open-The-File.com. */
  url: string
}

export const extensions: FileExtension[]
export function lookup(ext: string): FileExtension | undefined
