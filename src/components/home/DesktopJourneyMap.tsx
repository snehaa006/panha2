import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const ROAD_PATH =
  'M31 169.5L107.5 135.5L148.546 120.976C164.351 115.384 181.126 113.058 197.857 114.14L219.758 115.556C240.31 116.885 259.37 126.745 272.328 142.752V142.752C275.765 146.998 278.72 151.612 281.138 156.511L296.999 188.641L313.999 226.641L328.499 270.641L342.999 318.641L354.785 350.315C357.591 357.855 360.957 365.174 364.857 372.21L368.836 379.389C377.508 395.037 389.474 408.616 403.906 419.189L412.448 425.446C420.724 431.509 430.176 435.773 440.198 437.965V437.965C461.032 442.523 482.817 437.814 499.909 425.059L506.499 420.141L552.499 388.641L595.499 352.141L622.084 332.35C634.312 323.247 647.643 315.73 661.76 309.979L668.655 307.17C685.722 300.216 703.977 296.641 722.406 296.641H729.405C745.281 296.641 760.97 300.065 775.403 306.68V306.68C792.516 314.523 807.339 326.612 818.464 341.799L823.686 348.927C829.865 357.362 834.855 366.609 838.514 376.405V376.405C845.07 393.958 847.197 412.856 844.708 431.427L843.63 439.469C842.545 447.569 840.783 455.564 838.363 463.37L826.499 501.641L820.236 530.87C817.438 543.928 817.183 557.403 819.485 570.557L821.611 582.708C824.754 600.666 834.554 616.778 849.056 627.827L852.143 630.179C862.753 638.263 875.723 642.641 889.062 642.641V642.641C908.784 642.641 927.287 633.092 938.713 617.017L944.175 609.334C948.042 603.894 951.206 597.986 953.591 591.752L964.025 564.483C969.334 550.606 973.636 536.364 976.898 521.869L985.499 483.641L991.507 467.287C999.321 446.016 1013.35 427.586 1031.78 414.395L1037.22 410.497C1044.02 405.628 1051.6 401.95 1059.64 399.621V399.621C1083.3 392.759 1108.82 398.151 1127.69 413.997L1128.96 415.069C1132.98 418.441 1136.64 422.215 1139.88 426.331L1170.5 465.141L1179.65 476.579C1197.38 498.744 1219.23 517.272 1244 531.141V531.141L1268 543.641V543.641C1277.63 548.288 1287.81 551.666 1298.31 553.692L1311 556.141'
const journeyStops = [
  {
    id: 1,
    label: 'Ghosted',
    cx: 253,
    cy: 50,
    color: '#FF0000',
    pinPath: 'M251 72.1409V101.507',
    textX: 330,
    textY: 38,
    description: 'Getting left on read, mixed signals, and unexpected silence.',
    badgeWidth: 90,
  },
  {
    id: 2,
    label: 'FOMO',
    cx: 305,
    cy: 206,
    color: '#EAB308',
    pinPath: 'M303 228.141V257.507',
    textX: 180,
    textY: 194,
    description: 'The anxiety of falling behind while watching everyone succeed.',
    badgeWidth: 80,
  },
  {
    id: 3,
    label: 'Pressure',
    cx: 417,
    cy: 340,
    color: '#6A0572',
    pinPath: 'M415 362.141V391.507',
    textX: 310,
    textY: 328,
    description: 'High expectations, constant comparison, and no room to breathe.',
    badgeWidth: 105,
  },
  {
    id: 4,
    label: 'Left Out',
    cx: 767,
    cy: 225,
    color: '#1E90FF',
    pinPath: 'M765 247.141V276.507',
    textX: 660,
    textY: 213,
    description: 'Feeling like the backup friend, excluded from groups and plans.',
    badgeWidth: 95,
  },
  {
    id: 5,
    label: 'Self Doubt',
    cx: 810,
    cy: 409,
    color: '#16A34A',
    pinPath: 'M808 431.141V460.507',
    textX: 695,
    textY: 397,
    description: 'Cruel inner voice questioning your worth, looks, and abilities.',
    badgeWidth: 110,
  },
  {
    id: 6,
    label: 'Overthinking',
    cx: 1098,
    cy: 335,
    color: '#7681E7',
    pinPath: 'M1096 357.141V386.507',
    textX: 1220,
    textY: 323,
    description: '3 AM spirals, replaying past mistakes, and racing thoughts.',
    badgeWidth: 135,
  },
  {
    id: 7,
    label: 'Panha',
    subLabel: 'Your safe spot',
    cx: 1325,
    cy: 513,
    color: '#FF4A0E',
    pinPath: '',
    textX: 1325,
    textY: 450,
    description: 'Your safe spot. Listeners, buddies, and professionals ready to guide you.',
    badgeWidth: 80,
  },
]
const checkpoints = [
  {
    progress: 0.14,
    nodeIndex: 0,
  },
  {
    progress: 0.24,
    nodeIndex: 1,
  },
  {
    progress: 0.36,
    nodeIndex: 2,
  },
  {
    progress: 0.54,
    nodeIndex: 3,
  },
  {
    progress: 0.6,
    nodeIndex: 4,
  },
  {
    progress: 0.8,
    nodeIndex: 5,
  },
  {
    progress: 0.98,
    nodeIndex: 6,
  },
]
function CarIllustration() {
  return (
    <g>
      <defs>
        <filter id="car-shadow-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
        <filter id="light-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="headlightCone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fffbbf" stopOpacity="0.85" />
          <stop offset="30%" stopColor="#fef08a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="carPaint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="25%" stopColor="#2563eb" />
          <stop offset="70%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="roofPaint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="40%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e3f0ff" />
          <stop offset="40%" stopColor="#7fb5ec" />
          <stop offset="85%" stopColor="#1d4c7d" />
          <stop offset="100%" stopColor="#091b2e" />
        </linearGradient>
      </defs>
      <ellipse
        cx="-1.5"
        cy="2"
        rx="24"
        ry="12"
        fill="#000000"
        opacity="0.35"
        filter="url(#car-shadow-blur)"
      />
      <rect x="9" y="-12.5" width="7" height="2.5" rx="1" fill="#111111" />
      <rect x="9" y="10" width="7" height="2.5" rx="1" fill="#111111" />
      <rect x="-16" y="-12.5" width="7" height="2.5" rx="1" fill="#111111" />
      <rect x="-16" y="10" width="7" height="2.5" rx="1" fill="#111111" />
      <path
        d="M-23,-6 C-23,-10 -18,-11 -12,-11 C-8,-11 -5,-10 0,-10 C5,-10 8,-11 12,-11 C18,-11 23,-10 23,-6 L23,6 C23,10 18,11 12,11 C8,11 5,10 0,10 C-5,10 -8,11 -12,11 C-18,11 -23,10 -23,6 Z"
        fill="url(#carPaint)"
      />
      <path
        d="M-13,-7 C-13,-8 -7,-9 4,-9 C7,-9 10,-7 11,-5 C11.5,-3 11.5,3 11,5 C10,7 7,9 4,9 C-7,9 -13,8 -13,7 Z"
        fill="url(#glassGrad)"
      />
      <path
        d="M-8,-6.5 C-8,-7 -4,-7.5 2,-7.5 C3.5,-7.5 4.5,-6.5 5,-5 C5.5,-3.5 5.5,3.5 5,5 C4.5,6.5 3.5,7.5 2,7.5 C-4,7.5 -8,7 -8,6.5 Z"
        fill="url(#roofPaint)"
      />
      <path
        d="M-8,-7 L6,-3 M-12,3 L2,7"
        stroke="#ffffff"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M11,-4 C13,-4 18,-3 21,-2 M11,4 C13,4 18,3 21,2"
        stroke="#1e3a8a"
        strokeWidth="0.8"
        opacity="0.5"
        fill="none"
      />
      <path
        d="M7,-9 C7,-11 5,-12 4,-12 C3.5,-12 3.5,-11 4.5,-9.5 C5.5,-8.5 7,-9 7,-9 Z"
        fill="#2563eb"
        stroke="#1e3a8a"
        strokeWidth="0.5"
      />
      <path
        d="M7,9 C7,11 5,12 4,12 C3.5,12 3.5,11 4.5,9.5 C5.5,8.5 7,9 7,9 Z"
        fill="#2563eb"
        stroke="#1e3a8a"
        strokeWidth="0.5"
      />
      <circle cx="22" cy="-5" r="2.2" fill="#e2e8f0" />
      <circle cx="22" cy="5" r="2.2" fill="#e2e8f0" />
      <circle cx="-22" cy="-4.5" r="2" fill="#991b1b" />
      <circle cx="-22" cy="4.5" r="2" fill="#991b1b" />
      <path
        d="M-21,-8 C-22,-4 -22,4 -21,8"
        stroke="#3b82f6"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
        fill="none"
      />
    </g>
  )
}
export default function DesktopJourneyMap() {
  const [runKey, setRunKey] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [activeStop, setActiveStop] = useState(-1)
  const [isMounted, setIsMounted] = useState(false)
  const motionRef = useRef<SVGAnimateMotionElement>(null)
  const restart = () => {
    setIsFinished(false)
    setActiveStop(-1)
    setRunKey((prev) => prev + 1)
  }
  useEffect(() => {
    setIsMounted(true)
  }, [])
  useEffect(() => {
    if (!isMounted) return
    let startTime: number | null = null
    let frameId = 0
    const startMotion = () => {
      try {
        motionRef.current?.beginElement()
      } catch {
        // The browser may not support restarting SMIL animations; the static map still renders.
      }
    }
    startMotion()
    const motionTimeout = setTimeout(startMotion, 20)
    frameId = requestAnimationFrame(function tick(timestamp) {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      if (elapsed < 9500) {
        setIsFinished(false)
        const ratio = elapsed / 9500
        let current = -1
        for (let { progress, nodeIndex } of checkpoints) if (ratio >= progress) current = nodeIndex
        setActiveStop(current)
        frameId = requestAnimationFrame(tick)
      } else {
        setIsFinished(true)
        setActiveStop(6)
      }
    })
    return () => {
      clearTimeout(motionTimeout)
      cancelAnimationFrame(frameId)
    }
  }, [runKey, isMounted])
  return (
    <div className="w-full flex flex-col items-center">
      <div
        className="w-full max-w-[1451px] relative select-none"
        onClick={() => {
          if (isFinished) restart()
        }}
      >
        <svg
          viewBox="0 -12 1451 737"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <defs>
            <filter id="label-shadow" x="-20%" y="-40%" width="140%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
            </filter>
          </defs>
          <g>
            <path
              d="M383.976 358.906C412.343 358.906 428.362 365.358 445 383.906C461.638 402.454 474.532 428.324 470.714 455.872C466.895 483.421 454.075 506.469 432.254 525.017C410.434 543.565 385.203 552.839 356.563 552.839H312.427C292.462 552.839 275.554 567.561 272.808 587.337L266.598 632.044C265.775 637.971 262.914 643.428 258.507 647.476V647.476C240.634 663.896 212.043 648.76 215.576 624.747L249.659 393.084C252.547 373.453 269.39 358.906 289.233 358.906H383.976ZM401.569 481.648C411.388 475.102 416.98 466.51 418.344 455.872C419.707 445.234 416.434 436.779 408.524 430.506C400.614 423.96 415 393.906 445 383.906L386.449 410.93C382.183 412.898 377.604 414.1 372.921 414.48L325.516 418.326C308.512 419.705 294.743 432.702 292.385 449.599V449.599C289.328 471.505 306.342 491.058 328.462 491.058H364.337C379.339 491.058 391.749 487.922 401.569 481.648Z"
              fill="#A0CEF9"
            />
            <path
              d="M646.819 457.755C647.424 453.346 651.192 450.06 655.643 450.06H667.981C681.995 450.06 692.767 462.46 690.808 476.336L667.87 638.813C666.258 650.232 656.486 658.722 644.954 658.722H627.336C622.619 658.722 618.988 654.558 619.629 649.885V649.885C620.747 641.739 608.271 636.284 601.912 641.497C597.463 645.143 592.736 648.43 587.731 651.357C573.547 659.54 558.136 663.632 541.498 663.632C512.858 663.632 490.355 653.267 473.99 632.537C457.897 611.534 452.032 585.486 456.397 554.391C460.761 523.296 473.99 497.384 496.083 476.654C518.45 455.651 543.953 445.15 572.593 445.15C589.231 445.15 603.551 449.242 615.552 457.425C618.27 459.277 620.827 461.298 623.223 463.486C630.008 469.683 645.57 466.859 646.819 457.755V457.757ZM518.177 589.986C529.087 599.26 543.68 603.897 561.955 603.897C580.23 603.897 596.05 599.26 609.415 589.986C622.788 580.892 630.654 569.569 633.013 556.017C633.106 555.48 633.146 554.935 633.146 554.391V554.391C635.055 540.208 630.554 528.479 619.644 519.205C608.733 509.658 594.141 504.885 575.866 504.885C557.591 504.885 541.634 509.658 527.996 519.205C514.631 528.479 506.994 540.208 505.084 554.391C502.902 568.575 507.267 580.44 518.177 589.986Z"
              fill="#A0CEF9"
            />
            <path
              d="M1429.66 476.336C1431.62 462.46 1420.85 450.06 1406.83 450.06H1394.5C1390.05 450.06 1386.28 453.346 1385.67 457.757V457.757C1384.42 466.862 1368.86 469.685 1362.08 463.486C1359.68 461.298 1357.13 459.277 1354.41 457.425C1342.41 449.242 1328.09 445.15 1311.45 445.15C1282.81 445.15 1257.31 455.651 1234.94 476.654C1212.85 497.384 1199.62 523.296 1195.25 554.391C1190.89 585.486 1196.75 611.534 1212.85 632.537C1229.21 653.267 1251.71 663.632 1280.35 663.632C1296.99 663.632 1312.4 659.54 1326.59 651.357C1331.59 648.43 1336.32 645.143 1340.77 641.496C1347.12 636.284 1359.6 641.739 1358.48 649.885V649.885C1357.84 654.558 1361.47 658.722 1366.19 658.722H1383.8C1395.34 658.722 1405.11 650.233 1406.72 638.815L1429.66 476.336ZM1257.03 589.986C1267.94 599.26 1282.54 603.897 1300.81 603.897C1319.09 603.897 1334.91 599.26 1348.27 589.986C1361.64 580.892 1369.51 569.569 1371.86 556.017C1371.96 555.48 1372 554.935 1372 554.391V554.391C1373.91 540.208 1369.41 528.479 1358.5 519.205C1347.59 509.658 1333 504.885 1314.72 504.885C1296.45 504.885 1280.49 509.658 1266.85 519.205C1253.49 528.479 1245.85 540.208 1243.94 554.391C1241.76 568.575 1246.12 580.44 1257.03 589.986Z"
              fill="#A0CEF9"
            />
          </g>
          <path
            d="M115 102.641C146.501 86.1408 226.066 60.5022 268.875 81.6669C367.51 128.767 360.635 288.291 406.707 370.997C419.547 391.899 433.172 398.56 456.98 395.573C482.044 392.43 500.776 376.36 531.727 348.229C565.975 317.1 608.596 278.359 677.705 258.594C770.615 229.123 888.843 290.115 892.451 393.299C894.08 424.318 885.977 456.217 868.371 488.106C840.085 539.339 851.532 576.523 869.932 592.798C880.031 601.731 895.992 607.478 910.495 596.815C924.596 586.447 931.57 550.022 937.724 517.885C947.093 466.341 960.382 406.075 1006.1 376.136C1047.88 347.86 1113.26 349.343 1153.09 381.576C1208.72 425.105 1221.74 515.555 1302 532.971C1351.87 545.375 1339.11 581.019 1288 570.93C1226.81 559.686 1172.22 529.856 1139.58 482.417C1111.37 445.301 1099.99 433.426 1073.06 434.913C1038.61 436.816 1028.74 459.879 1014.75 532.972C1003.78 609.585 971.797 687.104 884.35 680.9C825.856 675.962 780.269 623.999 773.959 565.071C759.401 472.949 846.523 423.047 800.802 361.995C738.484 289.798 632.416 357.134 584.487 406.63C551.675 436.45 517.746 467.288 466.956 473.659C412.412 480.577 368.574 458.919 339.977 412.126C293.634 347.205 297.083 191.813 234.393 152.231C213.999 142.153 188.595 134.133 128.502 155.641C68.4085 177.149 25 199 13 180.141C13 141 83.4996 119.141 115 102.641Z"
            fill="#DBDFE7"
          />
          <path
            d={ROAD_PATH}
            stroke="#9D9D9D"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="20 20"
          />
          <g>
            <path
              d="M861.36 445.15C885.363 445.15 903.638 452.378 916.185 466.835C928.732 481.291 933.232 500.521 929.686 524.524L913.656 638.829C912.056 650.236 902.298 658.722 890.779 658.722V658.722C876.749 658.722 865.958 646.318 867.9 632.423L880.18 544.572C881.817 532.57 878.271 523.024 869.543 515.932C861.087 508.567 848.813 504.885 832.72 504.885C816.082 504.885 802.171 508.431 790.988 515.523C779.804 522.614 773.122 532.025 770.94 543.753L757.4 638.874C755.779 650.261 746.029 658.722 734.527 658.722V658.722C720.482 658.722 709.687 646.295 711.65 632.389L734.584 469.935C736.194 458.535 745.95 450.06 757.463 450.06H775.175C779.854 450.06 783.452 454.198 782.803 458.832V458.832C781.654 467.025 794.442 472.393 800.727 467.013C817.754 452.438 837.965 445.15 861.36 445.15Z"
              fill="#A0CEF9"
            />
            <path
              d="M1060 466.835C1084 466.835 1145.66 452.378 1158.21 466.835C1170.76 481.291 1175.26 500.521 1171.71 524.524L1155.68 638.829C1154.08 650.236 1144.32 658.722 1132.8 658.722V658.722C1118.77 658.722 1107.98 646.318 1109.92 632.423L1122.2 544.572C1123.84 532.57 1120.29 523.024 1111.57 515.932C1103.11 508.567 1090.84 504.885 1074.74 504.885C1057.83 504.885 1043.65 508.567 1032.19 515.932C1021.01 523.296 1014.46 533.116 1012.55 545.39L999.394 638.856C997.79 650.249 988.041 658.722 976.536 658.722V658.722C962.501 658.722 951.713 646.3 953.68 632.404L994.861 341.412C995.965 333.609 1000.37 326.656 1006.94 322.317V322.317C1029.4 307.506 1057.57 330.444 1047.61 355.437L1032.8 392.605C1032.4 393.627 1032.07 394.68 1031.83 395.753L1022.33 438.164C1019.03 452.915 1044.88 466.835 1060 466.835V466.835Z"
              fill="#A0CEF9"
            />
          </g>
          {journeyStops.map((item, index) => {
            const isReached = activeStop >= index
            const isActive = activeStop === index
            if (item.id === 7)
              return (
                <g key={item.id}>
                  <motion.circle
                    cx={item.cx}
                    cy={item.cy}
                    r="40"
                    fill="#FF4A0E"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                    }}
                  />
                  <circle cx={item.cx} cy={556} r="4" fill="white" />
                  <g>
                    <motion.g
                      animate={{
                        scale: isActive ? 1.12 : 1,
                        y: isActive ? -3 : 0,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 15,
                      }}
                    >
                      <path
                        d="M1322.48 556.891C1323.06 557.787 1324.08 558.385 1325.24 558.385C1326.4 558.385 1327.42 557.787 1328.02 556.891L1347.39 526.973C1349.99 522.948 1351.51 518.518 1351.51 513.385C1351.49 498.549 1339.83 487.141 1325.24 487.141C1310.65 487.141 1299 498.549 1299 513.385C1299 518.518 1300.51 522.948 1303.11 526.973L1322.48 556.891ZM1325.24 498.391C1333.52 498.391 1340.24 505.106 1340.24 513.385C1340.24 521.664 1333.52 528.379 1325.24 528.379C1316.96 528.379 1310.25 521.664 1310.25 513.385C1310.25 505.106 1316.96 498.391 1325.24 498.391Z"
                        fill="#FF4A0E"
                      />
                      <text
                        x={item.textX}
                        y={item.textY}
                        textAnchor="middle"
                        style={{
                          fontFamily: 'sans-serif',
                          fontWeight: 'bold',
                          fontSize: '22px',
                          fill: 'black',
                        }}
                      >
                        {item.label}
                      </text>
                      <text
                        x={item.textX}
                        y={582}
                        textAnchor="middle"
                        style={{
                          fontFamily: 'sans-serif',
                          fontSize: '14px',
                          fill: 'black',
                        }}
                      >
                        {item.subLabel}
                      </text>
                    </motion.g>
                  </g>
                </g>
              )
            const badgeX = item.textX - item.badgeWidth / 2
            const badgeY = item.textY - 20
            return (
              <motion.g
                key={item.id}
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: +!!isReached,
                }}
                transition={{
                  duration: 0.25,
                }}
              >
                <motion.path d={item.pinPath} stroke="white" strokeWidth="4" strokeLinecap="round" />
                {isReached && (
                  <>
                    <motion.circle
                      cx={item.cx}
                      cy={item.cy}
                      r="40"
                      fill={item.color}
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: [0.15, 0.5, 0.15],
                        scale: [1, 1.45, 1],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.6,
                        delay: 0.25 * index,
                        ease: 'easeInOut',
                      }}
                    />
                    <motion.circle
                      cx={item.cx}
                      cy={item.cy}
                      r="28"
                      fill={item.color}
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: [0.3, 0.75, 0.3],
                        scale: [1, 1.25, 1],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.2,
                        delay: 0.25 * index,
                        ease: 'easeInOut',
                      }}
                    />
                  </>
                )}
                <circle cx={item.cx} cy={item.cy} r="22" fill={item.color} />
                <motion.g
                  filter="url(#label-shadow)"
                  initial={{
                    scale: 0.3,
                    y: 15,
                  }}
                  animate={{
                    scale: isActive ? 1.08 : 1,
                    y: isActive ? -3 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 18,
                  }}
                >
                  <rect
                    x={badgeX - 10}
                    y={badgeY}
                    width={item.badgeWidth + 20}
                    height={28}
                    rx="14"
                    ry="14"
                    fill={item.color}
                    opacity="0.92"
                  />
                  <text
                    x={item.textX}
                    y={item.textY}
                    textAnchor="middle"
                    fill="white"
                    style={{
                      fontFamily: 'sans-serif',
                      fontSize: '16px',
                      fontWeight: '700',
                      letterSpacing: '0.2px',
                    }}
                  >
                    {item.label}
                  </text>
                </motion.g>
              </motion.g>
            )
          })}
          {isMounted && (
            <motion.g
              key={`desktop-car-run-${runKey}`}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.25,
              }}
              onClick={(event) => {
                event.stopPropagation()
                restart()
              }}
              className="cursor-pointer"
              style={{
                pointerEvents: 'auto',
              }}
            >
              <animateMotion
                ref={motionRef}
                begin="indefinite"
                dur="9.5s"
                repeatCount="1"
                fill="freeze"
                path={ROAD_PATH}
                rotate="auto"
                calcMode="linear"
                keyPoints="0;1"
                keyTimes="0;1"
              />
              <g transform="scale(1.25)">
                <CarIllustration />
              </g>
            </motion.g>
          )}
          {isMounted && isFinished && (
            <g
              onClick={(event) => {
                event.stopPropagation()
                restart()
              }}
              className="cursor-pointer"
              style={{
                pointerEvents: 'auto',
              }}
            >
              <circle cx="1311" cy="556" r="75" fill="transparent" />
            </g>
          )}
        </svg>
      </div>
    </div>
  )
}
