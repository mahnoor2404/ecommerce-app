import React from "react";

const FlowingBackground = () => {
  return (
    <svg 
      className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none"
      viewBox="0 0 1920 1080" 
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Large flowing wave at top */}
      <path 
        d="M 0,150 Q 300,80 600,120 T 1200,100 T 1920,150 L 1920,0 L 0,0 Z" 
        fill="#ffe4b5" 
        opacity="0.6"
      />
      
      {/* Flowing blob left side */}
      <path 
        d="M 0,300 Q 150,250 200,350 Q 250,450 150,550 Q 50,650 0,600 Z" 
        fill="#ffefd5" 
        opacity="0.5"
      />
      
      {/* Large organic shape center */}
      <path 
        d="M 500,400 Q 650,300 800,380 Q 950,460 900,600 Q 850,740 700,720 Q 550,700 500,600 Q 450,500 500,400 Z" 
        fill="#fff3cd" 
        opacity="0.6"
      />
      
      {/* Wave at right side */}
      <path 
        d="M 1920,200 Q 1700,250 1600,300 T 1500,500 Q 1550,650 1650,700 Q 1750,750 1920,700 Z" 
        fill="#ffe8cc" 
        opacity="0.5"
      />
      
      {/* Bottom flowing wave */}
      <path 
        d="M 0,1080 L 0,900 Q 200,850 400,900 T 800,920 T 1200,880 T 1600,920 Q 1800,940 1920,900 L 1920,1080 Z" 
        fill="#ffebcd" 
        opacity="0.6"
      />
      
      {/* Flowing shape bottom left */}
      <path 
        d="M 100,800 Q 250,750 350,820 Q 450,890 380,980 Q 310,1070 200,1000 Q 90,930 100,800 Z" 
        fill="#ffe5b4" 
        opacity="0.5"
      />
      
      {/* Organic blob top right */}
      <path 
        d="M 1400,150 Q 1550,100 1650,180 Q 1750,260 1700,350 Q 1650,440 1550,400 Q 1450,360 1400,280 Q 1350,200 1400,150 Z" 
        fill="#fff8dc" 
        opacity="0.6"
      />
      
      {/* Medium flowing shape center-left */}
      <path 
        d="M 300,500 Q 400,450 500,520 Q 600,590 530,680 Q 460,770 360,700 Q 260,630 300,500 Z" 
        fill="#ffd699" 
        opacity="0.4"
      />
      
      {/* Small organic shape center-right */}
      <path 
        d="M 1200,450 Q 1300,420 1380,480 Q 1460,540 1400,620 Q 1340,700 1250,650 Q 1160,600 1200,450 Z" 
        fill="#fff4e6" 
        opacity="0.5"
      />
      
      {/* Wave accent middle */}
      <path 
        d="M 600,600 Q 750,550 900,610 Q 1050,670 950,750 Q 850,830 700,780 Q 550,730 600,600 Z" 
        fill="#ffe0b3" 
        opacity="0.4"
      />
      
      {/* Top center flowing shape */}
      <path 
        d="M 800,100 Q 950,60 1050,130 Q 1150,200 1080,280 Q 1010,360 900,320 Q 790,280 800,100 Z" 
        fill="#ffedcc" 
        opacity="0.5"
      />
      
      {/* Bottom right organic blob */}
      <path 
        d="M 1400,850 Q 1500,800 1600,860 Q 1700,920 1650,1000 Q 1600,1080 1500,1050 Q 1400,1020 1400,850 Z" 
        fill="#fff9e6" 
        opacity="0.5"
      />
    </svg>
  );
};

export default FlowingBackground;