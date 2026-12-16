var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 540">
  <!-- Analógica de los 70: placa plateada arriba, cuero negro y detalles naranja. Nombres fijos: pantalla, disparador, boton-album, boton-menu y dial-<control>. -->
  <defs>
    <filter id="trazo" x="-2%" y="-2%" width="104%" height="104%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="11"/>
      <feDisplacementMap in="SourceGraphic" scale="3.2"/>
    </filter>
    <pattern id="cuero" width="14" height="14" patternUnits="userSpaceOnUse">
      <rect width="14" height="14" fill="#2B2A33"/>
      <circle cx="4" cy="4" r="1.6" fill="#3A3944"/><circle cx="11" cy="10" r="1.6" fill="#3A3944"/>
    </pattern>
  </defs>
  <rect width="1200" height="540" fill="#FFF3D6"/>
  <g filter="url(#trazo)">
  <rect x="10" y="10" width="1180" height="520" rx="40" fill="url(#cuero)" stroke="#1B1B2F" stroke-width="7"/>
  <path d="M10,120 L10,50 Q10,10 50,10 L1150,10 Q1190,10 1190,50 L1190,120 Z" fill="#D9DDE2" stroke="#1B1B2F" stroke-width="7"/>
  <path d="M44,40 L1150,40" stroke="#fff" stroke-opacity=".7" stroke-width="8" stroke-linecap="round"/>
  <rect x="10" y="116" width="1180" height="14" fill="#FF7A59" stroke="#1B1B2F" stroke-width="5"/>
  <rect x="54" y="144" width="664" height="370" rx="20" fill="#1B1B2F" stroke="#1B1B2F" stroke-width="6"/>
  <rect id="pantalla" x="70" y="160" width="632" height="338" rx="12" fill="#000"/>
  <text x="560" y="94" font-family="Bungee, sans-serif" font-size="30" fill="#1B1B2F" letter-spacing="3">VIAJERA 70</text>
  <g id="disparador">
    <circle cx="1090" cy="66" r="40" fill="#1B1B2F"/>
    <circle cx="1088" cy="60" r="34" fill="#FF7A59" stroke="#1B1B2F" stroke-width="6"/>
    <ellipse cx="1078" cy="48" rx="13" ry="8" fill="#fff" fill-opacity=".6"/>
  </g>
  <path d="M832,301 l14,9 l-14,9 z" fill="#FFF3D6"/>
  <g id="dial-apertura">
    <circle cx="955" cy="310" r="112" fill="#1B1B2F"/>
    <line x1="1053.0" y1="310.0" x2="1061.0" y2="310.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1052.5" y1="320.2" x2="1060.4" y2="321.1" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1050.9" y1="330.4" x2="1058.7" y2="332.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1048.2" y1="340.3" x2="1055.8" y2="342.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1044.5" y1="349.9" x2="1051.8" y2="353.1" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1039.9" y1="359.0" x2="1046.8" y2="363.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1034.3" y1="367.6" x2="1040.8" y2="372.3" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1027.8" y1="375.6" x2="1033.8" y2="380.9" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1020.6" y1="382.8" x2="1025.9" y2="388.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1012.6" y1="389.3" x2="1017.3" y2="395.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1004.0" y1="394.9" x2="1008.0" y2="401.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="994.9" y1="399.5" x2="998.1" y2="406.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="985.3" y1="403.2" x2="987.8" y2="410.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="975.4" y1="405.9" x2="977.0" y2="413.7" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="965.2" y1="407.5" x2="966.1" y2="415.4" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="955.0" y1="408.0" x2="955.0" y2="416.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="944.8" y1="407.5" x2="943.9" y2="415.4" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="934.6" y1="405.9" x2="933.0" y2="413.7" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="924.7" y1="403.2" x2="922.2" y2="410.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="915.1" y1="399.5" x2="911.9" y2="406.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="906.0" y1="394.9" x2="902.0" y2="401.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="897.4" y1="389.3" x2="892.7" y2="395.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="889.4" y1="382.8" x2="884.1" y2="388.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="882.2" y1="375.6" x2="876.2" y2="380.9" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="875.7" y1="367.6" x2="869.2" y2="372.3" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="870.1" y1="359.0" x2="863.2" y2="363.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="865.5" y1="349.9" x2="858.2" y2="353.1" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="861.8" y1="340.3" x2="854.2" y2="342.8" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="859.1" y1="330.4" x2="851.3" y2="332.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="857.5" y1="320.2" x2="849.6" y2="321.1" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="857.0" y1="310.0" x2="849.0" y2="310.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="857.5" y1="299.8" x2="849.6" y2="298.9" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="859.1" y1="289.6" x2="851.3" y2="288.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="861.8" y1="279.7" x2="854.2" y2="277.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="865.5" y1="270.1" x2="858.2" y2="266.9" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="870.1" y1="261.0" x2="863.2" y2="257.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="875.7" y1="252.4" x2="869.2" y2="247.7" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="882.2" y1="244.4" x2="876.2" y2="239.1" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="889.4" y1="237.2" x2="884.1" y2="231.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="897.4" y1="230.7" x2="892.7" y2="224.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="906.0" y1="225.1" x2="902.0" y2="218.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="915.1" y1="220.5" x2="911.9" y2="213.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="924.7" y1="216.8" x2="922.2" y2="209.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="934.6" y1="214.1" x2="933.0" y2="206.3" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="944.8" y1="212.5" x2="943.9" y2="204.6" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="955.0" y1="212.0" x2="955.0" y2="204.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="965.2" y1="212.5" x2="966.1" y2="204.6" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="975.4" y1="214.1" x2="977.0" y2="206.3" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="985.3" y1="216.8" x2="987.8" y2="209.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="994.9" y1="220.5" x2="998.1" y2="213.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1004.0" y1="225.1" x2="1008.0" y2="218.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1012.6" y1="230.7" x2="1017.3" y2="224.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1020.6" y1="237.2" x2="1025.9" y2="231.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1027.8" y1="244.4" x2="1033.8" y2="239.1" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1034.3" y1="252.4" x2="1040.8" y2="247.7" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1039.9" y1="261.0" x2="1046.8" y2="257.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1044.5" y1="270.1" x2="1051.8" y2="266.9" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1048.2" y1="279.7" x2="1055.8" y2="277.2" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1050.9" y1="289.6" x2="1058.7" y2="288.0" stroke="#D9DDE2" stroke-width="3"/>
    <line x1="1052.5" y1="299.8" x2="1060.4" y2="298.9" stroke="#D9DDE2" stroke-width="3"/>
    <circle cx="955" cy="310" r="96" fill="#D9DDE2" stroke="#1B1B2F" stroke-width="5"/>
    <circle cx="955" cy="310" r="64" fill="none" stroke="#9AA1AA" stroke-width="3"/>
    <path d="M980,230 A82,82 0 0 1 1030,280" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round"/>
    <circle cx="955" cy="310" r="13" fill="#1B1B2F"/>
  </g>
  <path d="M1040,441 l14,9 l-14,9 z" fill="#FFF3D6"/>
  <g id="dial-velocidad">
    <circle cx="1116" cy="450" r="62" fill="#1B1B2F"/>
    <line x1="1166.0" y1="450.0" x2="1174.0" y2="450.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1165.2" y1="458.7" x2="1173.1" y2="460.1" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1163.0" y1="467.1" x2="1170.5" y2="469.8" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1159.3" y1="475.0" x2="1166.2" y2="479.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1154.3" y1="482.1" x2="1160.4" y2="487.3" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1148.1" y1="488.3" x2="1153.3" y2="494.4" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1141.0" y1="493.3" x2="1145.0" y2="500.2" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1133.1" y1="497.0" x2="1135.8" y2="504.5" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1124.7" y1="499.2" x2="1126.1" y2="507.1" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1116.0" y1="500.0" x2="1116.0" y2="508.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1107.3" y1="499.2" x2="1105.9" y2="507.1" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1098.9" y1="497.0" x2="1096.2" y2="504.5" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1091.0" y1="493.3" x2="1087.0" y2="500.2" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1083.9" y1="488.3" x2="1078.7" y2="494.4" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1077.7" y1="482.1" x2="1071.6" y2="487.3" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1072.7" y1="475.0" x2="1065.8" y2="479.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1069.0" y1="467.1" x2="1061.5" y2="469.8" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1066.8" y1="458.7" x2="1058.9" y2="460.1" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1066.0" y1="450.0" x2="1058.0" y2="450.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1066.8" y1="441.3" x2="1058.9" y2="439.9" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1069.0" y1="432.9" x2="1061.5" y2="430.2" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1072.7" y1="425.0" x2="1065.8" y2="421.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1077.7" y1="417.9" x2="1071.6" y2="412.7" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1083.9" y1="411.7" x2="1078.7" y2="405.6" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1091.0" y1="406.7" x2="1087.0" y2="399.8" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1098.9" y1="403.0" x2="1096.2" y2="395.5" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1107.3" y1="400.8" x2="1105.9" y2="392.9" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1116.0" y1="400.0" x2="1116.0" y2="392.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1124.7" y1="400.8" x2="1126.1" y2="392.9" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1133.1" y1="403.0" x2="1135.8" y2="395.5" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1141.0" y1="406.7" x2="1145.0" y2="399.8" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1148.1" y1="411.7" x2="1153.3" y2="405.6" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1154.3" y1="417.9" x2="1160.4" y2="412.7" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1159.3" y1="425.0" x2="1166.2" y2="421.0" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1163.0" y1="432.9" x2="1170.5" y2="430.2" stroke="#FF7A59" stroke-width="3"/>
    <line x1="1165.2" y1="441.3" x2="1173.1" y2="439.9" stroke="#FF7A59" stroke-width="3"/>
    <circle cx="1116" cy="450" r="50" fill="#FF7A59" stroke="#1B1B2F" stroke-width="5"/>
    <path d="M1128,410 A42,42 0 0 1 1156,440" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round"/>
    <circle cx="1116" cy="450" r="8" fill="#1B1B2F"/>
  </g>
  <g id="boton-menu">
    <rect x="860" y="28" width="96" height="66" rx="14" fill="#B9BEC5" stroke="#1B1B2F" stroke-width="6"/>
    <path d="M884 47 h48" stroke="#1B1B2F" stroke-width="6" stroke-linecap="round"/><path d="M884 61 h48" stroke="#1B1B2F" stroke-width="6" stroke-linecap="round"/><path d="M884 75 h48" stroke="#1B1B2F" stroke-width="6" stroke-linecap="round"/>
  </g>
  <g id="boton-album">
    <rect x="740" y="456" width="96" height="58" rx="18" fill="#D9DDE2" stroke="#1B1B2F" stroke-width="5"/>
    <rect x="766" y="470" width="44" height="30" rx="4" fill="none" stroke="#1B1B2F" stroke-width="4"/>
    <path d="M770,496 l12,-12 l8,8 l6,-6 l10,10" fill="none" stroke="#1B1B2F" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
  </g>
</svg>
`;export{e as default};