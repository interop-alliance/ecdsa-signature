/*
 * Copyright (c) 2022-2024 Digital Bazaar, Inc. All rights reserved.
 */
import { sha256digest, sha384digest } from '@interop/data-integrity-proof'

/**
 * Hashes a string of data using SHA-256 or SHA-384.
 *
 * @param options - The options to use.
 * @param options.algorithm - The algorithm to use.
 * @param options.string - The string to hash.
 *
 * @returns The hash digest.
 */
export async function sha({
  algorithm,
  string
}: {
  algorithm: string
  string: string
}): Promise<Uint8Array> {
  return algorithm === 'SHA-256'
    ? sha256digest({ string })
    : sha384digest({ string })
}
