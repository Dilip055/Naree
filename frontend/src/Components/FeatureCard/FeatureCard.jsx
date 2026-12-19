import React, { useState } from "react";
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import LocalShippingTwoToneIcon from '@mui/icons-material/LocalShippingTwoTone';
import EventRepeatIcon from '@mui/icons-material/EventRepeat';
import AppShortcutIcon from '@mui/icons-material/AppShortcut';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import styles from "./FeaturesCard.module.css"

const features = [
  { id: 1, icon: <LocalShippingTwoToneIcon/>, title: "24-hour Dispatch", message: "We dispatch orders within 24 hours." },
  { id: 2, icon: <EventRepeatIcon />, title: "Easy Returns", message: "Exchange and returns are available for products within 5 days of delivery. Items must be in original condition with all tags intact. Pick-up is free within India." },
  { id: 3, icon: <AppShortcutIcon />, title: "Instant In-Store Experience", message: "Step into Click Shop's world of ethnic fashion with Live Video Shopping! Our experts offer real-time guidance, showcasing our latest collections and helping you find your perfect outfit. Book your session now for a personalized shopping experience from the comfort of your home." },
  { id: 4, icon: <ContentCutIcon />, title: "Custom Fitting", message: "Custom fitting is available for all customers,<br/> reach out to us on Chat or support. Product customization is also available - For example, you need product A's Skirt and product B's Top. Or if you need a specific product in a specific Color Reach out to us on chat or" },
];

const FeatureCard = ({ feature, onClick }) => {
  return (
    <div className={styles.featurecard} onClick={() => onClick(feature)}>
      <span className={styles.icon}>{feature.icon}</span>
      <p>{feature.title}</p>
    </div>
  );
};

const FeaturePopup = ({ feature, onClose }) => {
  if (!feature) return null;

  return (
    <div className={styles.modaloverlay} onClick={onClose}>
      <div className={styles.modalcontent} onClick={(e) => e.stopPropagation()}>
      <div className={styles.toptitle}>
     
        <h3>{feature.title}</h3>
         <span onClick={onClose}><CloseOutlinedIcon /></span>
       
        </div>
        <hr />
        <p>{feature.message}</p>
        <button>More About {feature.title}</button>
      </div>
    </div>
  );
};

const FeatureList = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div className={styles.featurescontainer}>
      {features.map((feature) => (
        <FeatureCard key={feature.id} feature={feature} onClick={setSelectedFeature} />
      ))}

      <FeaturePopup feature={selectedFeature} onClose={() => setSelectedFeature(null)} />
    </div>
  );
};

export default FeatureList;
