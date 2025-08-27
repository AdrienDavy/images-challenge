/**
 * Your function must convert a bits array into a bytes array (each byte must be computed from 8 bits)
 * If the last byte is incomplete (less than 8 bits), it must be ignored
 * For instance, this input:
 * [0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1]
 * The output should be:
 * [                   117,                    192]
 * You should avoid using `parseInt` and `toString` methods, use additions, multiplications and powers instead!
 * You can check this https://pixees.fr/informatiquelycee/n_site/isn_base_2.html and https://tube-numerique-educatif.apps.education.fr/w/8j9bzV3912WB2JCdowx6Yj if needed
 * @param bits is an array of bits
 * @returns an array of bytes
 */

export default function (bits: (1 | 0)[]): number[] {
  const bytes: number[] = [];

  for (let i = 8; i <= bits.length; i += 8) {
    const byteBits = bits.slice(i - 8, i); // 0-8 ; 8-16 ; ...
    let byte = 0;
    for (let exp = 7; exp >= 0; exp--) {
      const bit = byteBits[7 - exp]; // 0, 1, 2, ...
      if (bit === 1) {
        const value = Math.pow(2, exp); // 1 * 2 ** exp;
        byte += value;
      }
    }
    bytes.push(byte);
  }

  return bytes;
}
