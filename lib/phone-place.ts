const CALLING: [string, string][] = [
  ["1", "US/CA"], ["7", "RU"], ["20", "EG"], ["27", "ZA"], ["30", "GR"], ["31", "NL"], ["32", "BE"], ["33", "FR"],
  ["34", "ES"], ["36", "HU"], ["39", "IT"], ["40", "RO"], ["41", "CH"], ["43", "AT"], ["44", "GB"], ["45", "DK"],
  ["46", "SE"], ["47", "NO"], ["48", "PL"], ["49", "DE"], ["51", "PE"], ["52", "MX"], ["53", "CU"], ["54", "AR"],
  ["55", "BR"], ["56", "CL"], ["57", "CO"], ["58", "VE"], ["60", "MY"], ["61", "AU"], ["62", "ID"], ["63", "PH"],
  ["64", "NZ"], ["65", "SG"], ["66", "TH"], ["81", "JP"], ["82", "KR"], ["84", "VN"], ["86", "CN"], ["90", "TR"],
  ["91", "IN"], ["92", "PK"], ["93", "AF"], ["94", "LK"], ["95", "MM"], ["98", "IR"], ["212", "MA"], ["234", "NG"],
  ["254", "KE"], ["351", "PT"], ["353", "IE"], ["354", "IS"], ["358", "FI"], ["370", "LT"], ["371", "LV"],
  ["372", "EE"], ["380", "UA"], ["420", "CZ"], ["852", "HK"], ["886", "TW"], ["966", "SA"], ["971", "AE"], ["972", "IL"],
]

export function phonePlace(phone: string | null) {
  if (!phone?.startsWith("+")) return null
  const digits = phone.slice(1)
  const match = CALLING.filter(([code]) => digits.startsWith(code)).sort((a, b) => b[0].length - a[0].length)[0]
  if (!match) return { country: null, area: null }
  const area = match[0] === "1" ? digits.slice(1, 4) : null
  return { country: match[1], area }
}
