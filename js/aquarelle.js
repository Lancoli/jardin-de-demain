// Watercolour engine (from jardins-vivants): injects the #aquarelle and #aquarelle-papier SVG filters once.
// A block with class .watercolor and a <span class="wash"> child gets the torn, washed look (css/tile.css).
const DEFS = `
<svg class="fx-defs" width="0" height="0" aria-hidden="true" focusable="false">

  <filter id="aquarelle" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">

    <feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="2" seed="3" result="warpLarge"/>
    <feDisplacementMap in="SourceGraphic" in2="warpLarge" scale="13" xChannelSelector="R" yChannelSelector="G" result="shapeA"/>
    <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="8" result="warpMid"/>
    <feDisplacementMap in="shapeA" in2="warpMid" scale="5" xChannelSelector="R" yChannelSelector="G" result="shapeB"/>
    <feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="2" seed="13" result="warpFine"/>
    <feDisplacementMap in="shapeB" in2="warpFine" scale="3" xChannelSelector="R" yChannelSelector="G" result="shapeRaw"/>

    <feGaussianBlur in="shapeRaw" stdDeviation=".8" result="shapeSoft"/>
    <feComponentTransfer in="shapeSoft" result="shape">
      <feFuncA type="linear" slope="1.9" intercept="-.4"/>
    </feComponentTransfer>

    <feTurbulence type="fractalNoise" baseFrequency=".0045" numOctaves="3" seed="11" result="washNoise"/>
    <feColorMatrix in="washNoise" type="matrix" result="washLight"
      values="0 0 0 0 .92
              0 0 0 0 .96
              0 0 0 0 .86
              .55 0 0 0 -.24"/>
    <feComposite in="washLight" in2="shape" operator="in" result="washLightIn"/>
    <feColorMatrix in="washNoise" type="matrix" result="washDark"
      values="0 0 0 0 .06
              0 0 0 0 .18
              0 0 0 0 .11
              0 0 -1.1 0 .52"/>
    <feComposite in="washDark" in2="shape" operator="in" result="washDarkIn"/>

    <feTurbulence type="fractalNoise" baseFrequency=".004 .014" numOctaves="3" seed="21" result="brushNoise"/>
    <feColorMatrix in="brushNoise" type="matrix" result="brush"
      values="0 0 0 0 .9
              0 0 0 0 .95
              0 0 0 0 .85
              .34 0 0 0 -.17"/>
    <feComposite in="brush" in2="shape" operator="in" result="brushIn"/>

    <feMorphology in="shape" operator="erode" radius="1" result="inner"/>
    <feGaussianBlur in="inner" stdDeviation="4.5" result="innerSoft"/>
    <feComposite in="shape" in2="innerSoft" operator="out" result="rim"/>
    <feColorMatrix in="rim" type="matrix" result="rimDark"
      values="0 0 0 0 .05
              0 0 0 0 .15
              0 0 0 0 .09
              0 0 0 1 0"/>

    <!-- 4. the paper grain comes from the PNG tile set on .wash
            (image-set(url("assets/textures/paper-grain.png") 2x)): it goes through the filter with the shape -->

    <feMerge>
      <feMergeNode in="shape"/>
      <feMergeNode in="washLightIn"/>
      <feMergeNode in="brushIn"/>
      <feMergeNode in="washDarkIn"/>
      <feMergeNode in="rimDark"/>
    </feMerge>

  </filter>


  <filter id="aquarelle-papier" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">

    <feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="2" seed="17" result="warpLarge"/>
    <feDisplacementMap in="SourceGraphic" in2="warpLarge" scale="11" xChannelSelector="R" yChannelSelector="G" result="shapeA"/>
    <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="4" result="warpMid"/>
    <feDisplacementMap in="shapeA" in2="warpMid" scale="4" xChannelSelector="R" yChannelSelector="G" result="shapeB"/>
    <feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="2" seed="19" result="warpFine"/>
    <feDisplacementMap in="shapeB" in2="warpFine" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="shapeRaw"/>

    <feGaussianBlur in="shapeRaw" stdDeviation=".8" result="shapeSoft"/>
    <feComponentTransfer in="shapeSoft" result="shape">
      <feFuncA type="linear" slope="1.9" intercept="-.4"/>
    </feComponentTransfer>

    <feTurbulence type="fractalNoise" baseFrequency=".0045" numOctaves="3" seed="29" result="washNoise"/>
    <feColorMatrix in="washNoise" type="matrix" result="washDark"
      values="0 0 0 0 .80
              0 0 0 0 .77
              0 0 0 0 .66
              0 0 -.7 0 .32"/>
    <feComposite in="washDark" in2="shape" operator="in" result="washDarkIn"/>

    <feMorphology in="shape" operator="erode" radius="1" result="inner"/>
    <feGaussianBlur in="inner" stdDeviation="4" result="innerSoft"/>
    <feComposite in="shape" in2="innerSoft" operator="out" result="rim"/>
    <feColorMatrix in="rim" type="matrix" result="rimDark"
      values="0 0 0 0 .72
              0 0 0 0 .69
              0 0 0 0 .58
              0 0 0 .55 0"/>

    <feMerge>
      <feMergeNode in="shape"/>
      <feMergeNode in="washDarkIn"/>
      <feMergeNode in="rimDark"/>
    </feMerge>

  </filter>

</svg>
`;
if (!document.getElementById('aquarelle')) document.body.insertAdjacentHTML('afterbegin', DEFS);
