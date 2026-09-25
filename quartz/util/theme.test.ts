import test, { describe } from "node:test"
import assert from "node:assert"
import { googleFontHref, Theme } from "./theme"

const theme = (typography: Theme["typography"]): Theme => ({
  typography,
  cdnCaching: true,
  fontOrigin: "googleFonts",
  colors: {} as Theme["colors"],
})

describe("googleFontHref", () => {
  test("plain font names use the default weights", () => {
    const href = googleFontHref(
      theme({ header: "Fraunces", body: "DM Sans", code: "JetBrains Mono" }),
    )
    assert.strictEqual(
      href,
      "https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700&family=DM Sans:ital,wght@0,400;0,600;1,400;1,600&family=JetBrains Mono:wght@400;600&display=swap",
    )
  })

  test("opticalSize adds the opsz axis to every tuple", () => {
    const href = googleFontHref(
      theme({
        header: {
          name: "Fraunces",
          weights: [400, 500],
          includeItalic: true,
          opticalSize: "9..144",
        },
        body: { name: "DM Sans", weights: [400, 500], includeItalic: false, opticalSize: "9..40" },
        code: "JetBrains Mono",
      }),
    )
    assert.strictEqual(
      href,
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400;1,9..144,500&family=DM Sans:opsz,wght@9..40,400;9..40,500&family=JetBrains Mono:wght@400;600&display=swap",
    )
  })
})
