import {
  defineConfig,
  presetAttributify,
  presetIcons,
  // presetTypography,
  presetUno,
  // presetWebFonts,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify({
      prefix: 'w:',
      // prefixedOnly: true, // <--
    }),
    presetIcons,
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
