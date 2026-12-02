
import type { DataContent } from "@/app/site-config/types";

export const DATA__GOES_SEVERE_STORM_SIGNATURE_DETECTION: DataContent = {
  id: "goes-severe-storm-signature-detection",

  contentType: "data",

  title: "Severe Storm Signature Detection",

  description:
    "The NASA Severe Storm Signature Detection product uses deep learning and geostationary satellite imagery to identify overshooting tops (OTs) and above-anvil cirrus plumes (AACPs) associated with intense thunderstorms. These cloud-top signatures provide near-real-time situational awareness of locations where severe weather, including heavy rainfall, damaging winds, hail, and tornadoes, may have occurred, particularly in regions with limited ground-based observations.",

  thumbnailImage: {
    src: "/img/event/template-hero.webp",
    alt: "Severe Storm Signature Detection",
  },

  horizontalImage: {
    src: "/img/event/template-hero.webp",
    alt: "Severe Storm Signature Detection",
  },

  verticalImage: {
    src: "/img/event/template-hero.webp",
    alt: "Severe Storm Signature Detection",
  },

  themes: ["respond", "recover"],

  categories: [
    "flood",
    "severe weather",
    "tropical cyclone",
    "hurricane",
    "typhoon",
    "cyclone",
  ],

  relatedContent: [],

  body: [
    {
      type: "text",
      heading: "Summary",
      paragraphs: [
        "Storms that produce heavy rainfall, damaging winds, hail, and tornadoes often exhibit distinct cloud-top patterns in satellite imagery. Two of these patterns, overshooting tops (OTs) and above-anvil cirrus plumes (AACPs), are frequently observed in association with intense thunderstorms. Using deep learning techniques, researchers at NASA Langley Research Center developed software to automatically detect these severe storm signatures in Geostationary Operational Environmental Satellite (GOES) imagery. The resulting detections are provided on a 500-meter spatial grid, typically at 5-minute intervals.",
        "Overshooting tops form when strong convective updrafts penetrate above the surrounding thunderstorm anvil. Above-anvil cirrus plumes can develop when atmospheric processes associated with intense convection transport ice particles above the anvil, producing distinct cloud-top signatures. Both features provide satellite-based indicators of intense convective activity and potential severe weather at the surface.",
        "Emergency managers can use these raster data to quickly identify locations where severe storms may have occurred, complementing ground-based reports in regions with limited observations. Severe weather at the surface is more likely when both OTs and AACPs are detected, particularly in areas where detections are clustered or observed repeatedly. Elongated, nearly linear patterns of time-aggregated OT and AACP detections can indicate the tracks of intense thunderstorms.",
      ],
    },

    {
      type: "text",
      heading: "Suggested Use",
      paragraphs: [
        "This product supports near-real-time situational awareness of locations where severe storm impacts may have occurred. Satellite-based detections can complement ground-based weather radar observations, severe weather reports, and other remote sensing products to improve understanding of the spatial extent and evolution of intense thunderstorms.",
        "Emergency managers and disaster response personnel can use this product to target additional information collection, identify areas requiring further investigation, prioritize field assessments, and inform resource allocation. Time-aggregated detections can also help identify potential severe storm tracks and guide post-event damage assessments, particularly in areas with limited radar coverage or sparse surface observations.",
      ],
    },

    {
      type: "text",
      heading: "Terms of Use",
      paragraphs: [
        "NASA data and products are freely available to federal, state, public, nonprofit, and commercial users. These data products may be experimental or research-grade and may not be appropriate for operational use. These NASA data products, services, and the Disasters Mapping Portal are intended to aid decision-makers and enhance situational awareness, but the data are not guaranteed to be consistently available or routinely updated.",
      ],
    },

    {
      type: "text",
      heading: "Satellite/Sensor",
      paragraphs: [
        "Advanced Baseline Imager (ABI) aboard the Geostationary Operational Environmental Satellite-R (GOES-R) series, utilizing Band 13 (10.3-micron clean infrared window) and Band 15 (12.3-micron dirty infrared window). Global Forecast System (GFS) tropopause temperature fields provide additional atmospheric information for the detection algorithm.",
      ],
    },

    {
      type: "text",
      heading: "Resolution",
      paragraphs: [
        "Approximately 500 meters (0.5 km) horizontal grid spacing, interpolated from GOES ABI infrared imagery with a native spatial resolution of approximately 2 km at the satellite subpoint. Input satellite imagery is typically available at 5–10-minute intervals, depending on the satellite scan mode and data availability.",
      ],
    },

    {
      type: "text",
      heading: "Credits",
      paragraphs: [
        "NASA Langley Research Center (LaRC), National Oceanic and Atmospheric Administration (NOAA) GOES-R Program, NOAA National Centers for Environmental Prediction (NCEP), and the University of Oklahoma School of Meteorology.",
        "Users of this software are requested to contact the development team prior to publication and acknowledge their contribution. When using this software, please cite the technical background and validation described in the following publication:",
        "Cooney, J. W., Bedka, K. M., Liles, C. A., and Homeyer, C. R. (2025). Automated Detection of Overshooting Tops and Above-Anvil Cirrus Plumes within Geostationary Imagery Using Deep Learning. Artificial Intelligence for the Earth Systems, 4(2). https://doi.org/10.1175/AIES-D-24-0037.1",
      ],
    },

    {
      type: "text",
      heading: "Tags",
      paragraphs: [
        "NASA, NOAA, GOES, GOES-R, ABI, GFS, Severe Weather, Severe Storms, Thunderstorms, Convection, Overshooting Tops, OT, Above-Anvil Cirrus Plumes, AACP, Cloud-Top Signatures, Infrared Imagery, Brightness Temperature, Tropopause Temperature, Deep Learning, Machine Learning, Artificial Intelligence, Storm Tracks, Tornadoes, Hail, Damaging Winds, Heavy Rainfall, Flash Flooding, Near Real-Time, Situational Awareness, Damage Assessment, Disaster Response",
      ],
    },

    {
      type: "text",
      heading: "Further References",
      paragraphs: [
        "NASA Severe Storm Signature Detection Software: https://github.com/nasa/svrstormsig",
        "Technical Background and Validation: https://doi.org/10.1175/AIES-D-24-0037.1",
      ],
    },
  ],
};
