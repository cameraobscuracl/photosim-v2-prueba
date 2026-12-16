var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 540">
  <!-- Réflex profesional: cuerpo negro mate, empuñadura con goma y detalles en amarillo. Nombres fijos: pantalla, disparador, boton-album, boton-menu y dial-<control>. -->
  <defs>
    <filter id="trazo" x="-2%" y="-2%" width="104%" height="104%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="31"/>
      <feDisplacementMap in="SourceGraphic" scale="3.2"/>
    </filter>
    <pattern id="goma" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="10" height="10" fill="#2A2A33"/><path d="M0 10 L10 0" stroke="#33333D" stroke-width="2"/>
    </pattern>
  </defs>
  <rect width="1200" height="540" fill="#FFF3D6"/>
  <g filter="url(#trazo)">
  <rect x="10" y="10" width="1180" height="520" rx="40" fill="#24242C" stroke="#0E0E14" stroke-width="7"/>
  <path d="M810,10 L1150,10 Q1190,10 1190,50 L1190,490 Q1190,530 1150,530 L810,530 Z" fill="url(#goma)" stroke="#0E0E14" stroke-width="7"/>
  <path d="M40,40 L780,40" stroke="#fff" stroke-opacity=".18" stroke-width="8" stroke-linecap="round"/>
  <rect x="54" y="66" width="736" height="408" rx="18" fill="#0E0E14"/>
  <rect id="pantalla" x="70" y="78" width="704" height="392" rx="10" fill="#000"/>
  <rect x="70" y="490" width="36" height="8" fill="#FFC93C"/>
  <text x="116" y="500" font-family="Bungee, sans-serif" font-size="22" fill="#D9DDE2" letter-spacing="3">PRO X</text>
  <g id="disparador">
    <circle cx="1118" cy="62" r="36" fill="#0E0E14"/>
    <circle cx="1116" cy="58" r="30" fill="#FFC93C" stroke="#0E0E14" stroke-width="6"/>
    <ellipse cx="1106" cy="46" rx="11" ry="7" fill="#fff" fill-opacity=".6"/>
  </g>
  <path d="M805,181 l14,9 l-14,9 z" fill="#FFC93C"/>
  <g id="dial-apertura">
    <circle cx="915" cy="190" r="92" fill="#0E0E14"/>
    <line x1="994.0" y1="190.0" x2="1002.0" y2="190.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="993.5" y1="198.8" x2="1001.5" y2="199.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="992.0" y1="207.6" x2="999.8" y2="209.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="989.6" y1="216.1" x2="997.1" y2="218.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="986.2" y1="224.3" x2="993.4" y2="227.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="981.9" y1="232.0" x2="988.7" y2="236.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="976.8" y1="239.3" x2="983.0" y2="244.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="970.9" y1="245.9" x2="976.5" y2="251.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="964.3" y1="251.8" x2="969.2" y2="258.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="957.0" y1="256.9" x2="961.3" y2="263.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="949.3" y1="261.2" x2="952.7" y2="268.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="941.1" y1="264.6" x2="943.7" y2="272.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="932.6" y1="267.0" x2="934.4" y2="274.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="923.8" y1="268.5" x2="924.7" y2="276.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="915.0" y1="269.0" x2="915.0" y2="277.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="906.2" y1="268.5" x2="905.3" y2="276.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="897.4" y1="267.0" x2="895.6" y2="274.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="888.9" y1="264.6" x2="886.3" y2="272.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="880.7" y1="261.2" x2="877.3" y2="268.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="873.0" y1="256.9" x2="868.7" y2="263.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="865.7" y1="251.8" x2="860.8" y2="258.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="859.1" y1="245.9" x2="853.5" y2="251.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="853.2" y1="239.3" x2="847.0" y2="244.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="848.1" y1="232.0" x2="841.3" y2="236.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="843.8" y1="224.3" x2="836.6" y2="227.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="840.4" y1="216.1" x2="832.9" y2="218.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="838.0" y1="207.6" x2="830.2" y2="209.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="836.5" y1="198.8" x2="828.5" y2="199.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="836.0" y1="190.0" x2="828.0" y2="190.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="836.5" y1="181.2" x2="828.5" y2="180.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="838.0" y1="172.4" x2="830.2" y2="170.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="840.4" y1="163.9" x2="832.9" y2="161.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="843.8" y1="155.7" x2="836.6" y2="152.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="848.1" y1="148.0" x2="841.3" y2="143.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="853.2" y1="140.7" x2="847.0" y2="135.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="859.1" y1="134.1" x2="853.5" y2="128.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="865.7" y1="128.2" x2="860.8" y2="122.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="873.0" y1="123.1" x2="868.7" y2="116.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="880.7" y1="118.8" x2="877.3" y2="111.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="888.9" y1="115.4" x2="886.3" y2="107.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="897.4" y1="113.0" x2="895.6" y2="105.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="906.2" y1="111.5" x2="905.3" y2="103.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="915.0" y1="111.0" x2="915.0" y2="103.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="923.8" y1="111.5" x2="924.7" y2="103.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="932.6" y1="113.0" x2="934.4" y2="105.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="941.1" y1="115.4" x2="943.7" y2="107.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="949.3" y1="118.8" x2="952.7" y2="111.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="957.0" y1="123.1" x2="961.3" y2="116.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="964.3" y1="128.2" x2="969.2" y2="122.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="970.9" y1="134.1" x2="976.5" y2="128.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="976.8" y1="140.7" x2="983.0" y2="135.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="981.9" y1="148.0" x2="988.7" y2="143.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="986.2" y1="155.7" x2="993.4" y2="152.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="989.6" y1="163.9" x2="997.1" y2="161.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="992.0" y1="172.4" x2="999.8" y2="170.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="993.5" y1="181.2" x2="1001.5" y2="180.3" stroke="#FFC93C" stroke-width="3"/>
    <circle cx="915" cy="190" r="80" fill="#D9DDE2" stroke="#0E0E14" stroke-width="5"/>
    <path d="M936,127 A67,67 0 0 1 978,169" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
    <circle cx="915" cy="190" r="11" fill="#0E0E14"/>
  </g>
  <path d="M1014,206 l14,9 l-14,9 z" fill="#FFC93C"/>
  <g id="dial-velocidad">
    <circle cx="1100" cy="215" r="68" fill="#0E0E14"/>
    <line x1="1155.0" y1="215.0" x2="1163.0" y2="215.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1154.3" y1="223.6" x2="1162.2" y2="224.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1152.3" y1="232.0" x2="1159.9" y2="234.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1149.0" y1="240.0" x2="1156.1" y2="243.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1144.5" y1="247.3" x2="1151.0" y2="252.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1138.9" y1="253.9" x2="1144.5" y2="259.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1132.3" y1="259.5" x2="1137.0" y2="266.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1125.0" y1="264.0" x2="1128.6" y2="271.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1117.0" y1="267.3" x2="1119.5" y2="274.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1108.6" y1="269.3" x2="1109.9" y2="277.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1100.0" y1="270.0" x2="1100.0" y2="278.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1091.4" y1="269.3" x2="1090.1" y2="277.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1083.0" y1="267.3" x2="1080.5" y2="274.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1075.0" y1="264.0" x2="1071.4" y2="271.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1067.7" y1="259.5" x2="1063.0" y2="266.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1061.1" y1="253.9" x2="1055.5" y2="259.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1055.5" y1="247.3" x2="1049.0" y2="252.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1051.0" y1="240.0" x2="1043.9" y2="243.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1047.7" y1="232.0" x2="1040.1" y2="234.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1045.7" y1="223.6" x2="1037.8" y2="224.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1045.0" y1="215.0" x2="1037.0" y2="215.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1045.7" y1="206.4" x2="1037.8" y2="205.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1047.7" y1="198.0" x2="1040.1" y2="195.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1051.0" y1="190.0" x2="1043.9" y2="186.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1055.5" y1="182.7" x2="1049.0" y2="178.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1061.1" y1="176.1" x2="1055.5" y2="170.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1067.7" y1="170.5" x2="1063.0" y2="164.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1075.0" y1="166.0" x2="1071.4" y2="158.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1083.0" y1="162.7" x2="1080.5" y2="155.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1091.4" y1="160.7" x2="1090.1" y2="152.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1100.0" y1="160.0" x2="1100.0" y2="152.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1108.6" y1="160.7" x2="1109.9" y2="152.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1117.0" y1="162.7" x2="1119.5" y2="155.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1125.0" y1="166.0" x2="1128.6" y2="158.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1132.3" y1="170.5" x2="1137.0" y2="164.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1138.9" y1="176.1" x2="1144.5" y2="170.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1144.5" y1="182.7" x2="1151.0" y2="178.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1149.0" y1="190.0" x2="1156.1" y2="186.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1152.3" y1="198.0" x2="1159.9" y2="195.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="1154.3" y1="206.4" x2="1162.2" y2="205.1" stroke="#FFC93C" stroke-width="3"/>
    <circle cx="1100" cy="215" r="56" fill="#D9DDE2" stroke="#0E0E14" stroke-width="5"/>
    <path d="M1115,170 A48,48 0 0 1 1145,200" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
    <circle cx="1100" cy="215" r="8" fill="#0E0E14"/>
  </g>
  <path d="M831,376 l14,9 l-14,9 z" fill="#FFC93C"/>
  <g id="dial-iso">
    <circle cx="915" cy="385" r="66" fill="#0E0E14"/>
    <line x1="968.0" y1="385.0" x2="976.0" y2="385.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="967.3" y1="393.3" x2="975.2" y2="394.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="965.4" y1="401.4" x2="973.0" y2="403.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="962.2" y1="409.1" x2="969.4" y2="412.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="957.9" y1="416.2" x2="964.4" y2="420.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="952.5" y1="422.5" x2="958.1" y2="428.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="946.2" y1="427.9" x2="950.9" y2="434.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="939.1" y1="432.2" x2="942.7" y2="439.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="931.4" y1="435.4" x2="933.9" y2="443.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="923.3" y1="437.3" x2="924.5" y2="445.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="915.0" y1="438.0" x2="915.0" y2="446.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="906.7" y1="437.3" x2="905.5" y2="445.2" stroke="#FFC93C" stroke-width="3"/>
    <line x1="898.6" y1="435.4" x2="896.1" y2="443.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="890.9" y1="432.2" x2="887.3" y2="439.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="883.8" y1="427.9" x2="879.1" y2="434.4" stroke="#FFC93C" stroke-width="3"/>
    <line x1="877.5" y1="422.5" x2="871.9" y2="428.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="872.1" y1="416.2" x2="865.6" y2="420.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="867.8" y1="409.1" x2="860.6" y2="412.7" stroke="#FFC93C" stroke-width="3"/>
    <line x1="864.6" y1="401.4" x2="857.0" y2="403.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="862.7" y1="393.3" x2="854.8" y2="394.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="862.0" y1="385.0" x2="854.0" y2="385.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="862.7" y1="376.7" x2="854.8" y2="375.5" stroke="#FFC93C" stroke-width="3"/>
    <line x1="864.6" y1="368.6" x2="857.0" y2="366.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="867.8" y1="360.9" x2="860.6" y2="357.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="872.1" y1="353.8" x2="865.6" y2="349.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="877.5" y1="347.5" x2="871.9" y2="341.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="883.8" y1="342.1" x2="879.1" y2="335.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="890.9" y1="337.8" x2="887.3" y2="330.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="898.6" y1="334.6" x2="896.1" y2="327.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="906.7" y1="332.7" x2="905.5" y2="324.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="915.0" y1="332.0" x2="915.0" y2="324.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="923.3" y1="332.7" x2="924.5" y2="324.8" stroke="#FFC93C" stroke-width="3"/>
    <line x1="931.4" y1="334.6" x2="933.9" y2="327.0" stroke="#FFC93C" stroke-width="3"/>
    <line x1="939.1" y1="337.8" x2="942.7" y2="330.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="946.2" y1="342.1" x2="950.9" y2="335.6" stroke="#FFC93C" stroke-width="3"/>
    <line x1="952.5" y1="347.5" x2="958.1" y2="341.9" stroke="#FFC93C" stroke-width="3"/>
    <line x1="957.9" y1="353.8" x2="964.4" y2="349.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="962.2" y1="360.9" x2="969.4" y2="357.3" stroke="#FFC93C" stroke-width="3"/>
    <line x1="965.4" y1="368.6" x2="973.0" y2="366.1" stroke="#FFC93C" stroke-width="3"/>
    <line x1="967.3" y1="376.7" x2="975.2" y2="375.5" stroke="#FFC93C" stroke-width="3"/>
    <circle cx="915" cy="385" r="54" fill="#D9DDE2" stroke="#0E0E14" stroke-width="5"/>
    <path d="M930,342 A46,46 0 0 1 958,370" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
    <circle cx="915" cy="385" r="8" fill="#0E0E14"/>
  </g>
  <path d="M1030,361 l14,9 l-14,9 z" fill="#FFC93C"/>
  <g id="dial-flash">
    <circle cx="1100" cy="370" r="52" fill="#0E0E14"/>
    <line x1="1139.0" y1="370.0" x2="1147.0" y2="370.0" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1138.0" y1="378.7" x2="1145.8" y2="380.5" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1135.1" y1="386.9" x2="1142.3" y2="390.4" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1130.5" y1="394.3" x2="1136.7" y2="399.3" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1124.3" y1="400.5" x2="1129.3" y2="406.7" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1116.9" y1="405.1" x2="1120.4" y2="412.3" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1108.7" y1="408.0" x2="1110.5" y2="415.8" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1100.0" y1="409.0" x2="1100.0" y2="417.0" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1091.3" y1="408.0" x2="1089.5" y2="415.8" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1083.1" y1="405.1" x2="1079.6" y2="412.3" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1075.7" y1="400.5" x2="1070.7" y2="406.7" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1069.5" y1="394.3" x2="1063.3" y2="399.3" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1064.9" y1="386.9" x2="1057.7" y2="390.4" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1062.0" y1="378.7" x2="1054.2" y2="380.5" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1061.0" y1="370.0" x2="1053.0" y2="370.0" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1062.0" y1="361.3" x2="1054.2" y2="359.5" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1064.9" y1="353.1" x2="1057.7" y2="349.6" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1069.5" y1="345.7" x2="1063.3" y2="340.7" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1075.7" y1="339.5" x2="1070.7" y2="333.3" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1083.1" y1="334.9" x2="1079.6" y2="327.7" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1091.3" y1="332.0" x2="1089.5" y2="324.2" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1100.0" y1="331.0" x2="1100.0" y2="323.0" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1108.7" y1="332.0" x2="1110.5" y2="324.2" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1116.9" y1="334.9" x2="1120.4" y2="327.7" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1124.3" y1="339.5" x2="1129.3" y2="333.3" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1130.5" y1="345.7" x2="1136.7" y2="340.7" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1135.1" y1="353.1" x2="1142.3" y2="349.6" stroke="#3A3A46" stroke-width="3"/>
    <line x1="1138.0" y1="361.3" x2="1145.8" y2="359.5" stroke="#3A3A46" stroke-width="3"/>
    <circle cx="1100" cy="370" r="40" fill="#FFC93C" stroke="#0E0E14" stroke-width="5"/>
    <path d="M1111,337 A35,35 0 0 1 1133,359" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
    <circle cx="1100" cy="370" r="7" fill="#0E0E14"/>
  </g>
  <g id="boton-menu">
    <rect x="970" y="26" width="92" height="62" rx="14" fill="#3A3A46" stroke="#0E0E14" stroke-width="5"/>
    <path d="M992 43 h48" stroke="#FFC93C" stroke-width="6" stroke-linecap="round"/><path d="M992 57 h48" stroke="#FFC93C" stroke-width="6" stroke-linecap="round"/><path d="M992 71 h48" stroke="#FFC93C" stroke-width="6" stroke-linecap="round"/>
  </g>
  <g id="boton-album">
    <rect x="1050" y="440" width="96" height="44" rx="14" fill="#3A3A46" stroke="#0E0E14" stroke-width="5"/>
    <rect x="1082" y="450" width="34" height="24" rx="3" fill="none" stroke="#FFC93C" stroke-width="4"/>
  </g>
  </g>
</svg>
`;export{e as default};