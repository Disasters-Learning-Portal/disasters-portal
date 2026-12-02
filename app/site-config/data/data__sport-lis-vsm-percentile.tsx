
import type { DataContent } from "@/app/site-config/types";

export const DATA__SPORT_LIS_VSM_PCT: DataContent = {
  id: "sport-lis-vsm-percentile",

  contentType: "data",

  title: "SPoRT LIS Volumetric Soil Moisture (VSM) Percentile",

  description:
    "The NASA SPoRT Land Information System (SPoRT-LIS) Volumetric Soil Moisture (VSM) Percentile product characterizes how unusually wet or dry current soil conditions are relative to a 33-year (1981–2013) historical climatology. This near-real-time product provides soil moisture percentiles at multiple soil depths, supporting drought monitoring, agricultural assessment, wildfire risk assessment, and flood potential analysis.",

  thumbnailImage: {
    src: "/img/event/template-hero.webp",
    alt: "SPoRT LIS VSM Percentile",
  },

  horizontalImage: {
    src: "/img/event/template-hero.webp",
    alt: "SPoRT LIS VSM Percentile",
  },

  verticalImage: {
    src: "/img/event/template-hero.webp",
    alt: "SPoRT LIS VSM Percentile",
  },

  themes: ["respond", "resilience", "prepare", "recover"],

  categories: [
    "earthquake",
    "fire",
    "flood",
    "heat",
    "landslide",
    "severe weather",
    "tropical cyclone",
    "hurricane",
    "typhoon",
    "cyclone",
    "volcano",
    "tsunami",
    "winter weather",
  ],

  relatedContent: ["sport-lis-rsm"],

  body: [
    {
      type: "text",
      heading: "Summary",
      paragraphs: [
        "The NASA Land Information System (LIS) is a high-performance land surface modeling and data assimilation system used to characterize land surface states and fluxes by integrating satellite-derived datasets, ground-based observations, and model reanalyses. The NASA Short-term Prediction Research and Transition (SPoRT) Center at Marshall Space Flight Center (MSFC) developed a real-time configuration of LIS (SPoRT-LIS), which is designed for use in experimental operations by domestic and international users. SPoRT-LIS is an observation-driven historical and real-time modeling system that runs the Noah land surface model across the contiguous United States (CONUS). It provides soil moisture estimates at approximately 3-km horizontal grid spacing over a 2-meter-deep soil column and has been validated for regional applications and against U.S. Drought Monitor products.",
        "SPoRT-LIS uses a 33-year soil moisture climatology spanning 1981–2013. Historical and real-time simulations are driven by atmospheric analyses from the operational North American Land Data Assimilation System Phase 2 (NLDAS-2) through four days prior to the current time, and by the National Centers for Environmental Prediction (NCEP) Global Data Assimilation System (GDAS) in combination with hourly Multi-Radar Multi-Sensor (MRMS) precipitation estimates from four days prior to the present. A unique feature of SPoRT-LIS is the incorporation of daily, real-time satellite retrievals of Visible Infrared Imaging Radiometer Suite (VIIRS) Green Vegetation Fraction (GVF) since 2012, which results in more representative estimates of evapotranspiration and soil moisture than those obtained using a fixed seasonal depiction of vegetation in the model.",
        "The 33-year soil moisture climatology also provides the historical reference for real-time soil moisture percentiles evaluated for counties across the contiguous United States and at each modeled grid point. Present-day soil moisture analyses are compared with daily historical distributions to determine how unusually wet or dry conditions are for a specific day of the year. Soil moisture percentile maps are generated for the model layers, and these data are frequently referenced by scientists and operational agencies contributing to the weekly U.S. Drought Monitor product.",
      ],
    },

    {
      type: "text",
      heading: "Suggested Use",
      paragraphs: [
        "This product can be used for drought assessment, wildfire risk assessment, evaluation of flood potential associated with heavy precipitation and unusually wet soils, and contextualization of current soil moisture conditions relative to historical values. The soil moisture percentile represents the percentile rank of the current day's soil moisture value relative to the historical distribution for the corresponding day of the year within the 33-year climatology. The percentile provides historical context for determining whether soil moisture conditions are unusually wet, unusually dry, or near normal.",
        "Soil moisture percentiles are displayed using an 11-class, multicolor classified color ramp. Low percentile categories (≤30th percentile) use colors consistent with those used in the weekly U.S. Drought Monitor products, ranging from yellow to dark red. High percentile categories (≥70th percentile) are represented by increasingly intense shades of blue. Intermediate percentiles between the 30th and 70th percentiles are represented by a nominal gray shade.",
        "The 0–200 cm layer combines SPoRT-LIS soil moisture analyses from all four model layers: 0–10 cm, 10–40 cm, 40–100 cm, and 100–200 cm. The cumulative 0–200 cm layer responds more slowly to precipitation events or prolonged periods without precipitation than shallower cumulative soil moisture products. It takes considerably longer for rainfall and snowmelt to infiltrate from the upper soil layers into the deeper layers at 40–100 cm and 100–200 cm, or for deeper soil layers to dry through evapotranspiration and drainage processes. Soil moisture percentile anomalies throughout the 0–200 cm soil column may respond to persistent meteorological conditions on timescales of months to years, particularly during prolonged drying periods, depending on soil characteristics and hydrological responsiveness.",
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
      heading: "Data Caveats",
      paragraphs: [
        "The quality of SPoRT-LIS output depends on the quality of the input forcing analyses. Occasional soil moisture artifacts may appear in the spatial maps due to quality control issues in the input datasets. These artifacts may manifest as unusually low or high percentiles, particularly along international borders and coastlines, or as isolated dry bull's-eyes near rain gauges with data quality issues.",
      ],
    },

    {
      type: "text",
      heading: "Satellite/Sensor",
      paragraphs: [
        "NASA Land Information System (LIS) and Noah land surface model (LSM), driven by meteorological analyses, ground-based and radar-derived precipitation estimates, and satellite-derived observations, including Visible Infrared Imaging Radiometer Suite (VIIRS) Green Vegetation Fraction (GVF).",
      ],
    },

    {
      type: "text",
      heading: "Resolution",
      paragraphs: [
        "Approximately 3 km horizontal grid spacing. Soil moisture percentiles are available for cumulative soil depths of 0–10 cm, 0–40 cm, 0–100 cm, and 0–200 cm.",
      ],
    },

    {
      type: "text",
      heading: "Credits",
      paragraphs: [
        "NASA Short-term Prediction Research and Transition (SPoRT) Center at Marshall Space Flight Center (MSFC), NASA Goddard Space Flight Center (GSFC) Land Information System (LIS) Team, NOAA National Centers for Environmental Prediction (NCEP), and NOAA National Severe Storms Laboratory (NSSL).",
      ],
    },

    {
      type: "text",
      heading: "Tags",
      paragraphs: [
        "NASA, SPoRT, LIS, Noah, VIIRS, NLDAS-2, GDAS, MRMS, Volumetric Soil Moisture, VSM, Soil Moisture Percentile, Soil Moisture Anomaly, Root Zone Soil Moisture, Land Surface Modeling, Hydrology, Drought, Flooding, Wildfire Risk, Agriculture, Antecedent Soil Moisture, Climatology, Near Real-Time, Disaster Response",
      ],
    },

    {
      type: "text",
      heading: "Further References",
      paragraphs: [
        "NASA SPoRT Project Page: https://weather.ndc.nasa.gov/sport/",
        "Real-Time SPoRT-LIS Viewer: https://weather.ndc.nasa.gov/sport/viewer/?dataset=lis_conus",
        "NASA Land Information System Project Page: https://lis.gsfc.nasa.gov/",
        "U.S. Drought Monitor: https://droughtmonitor.unl.edu/",
      ],
    },
  ],
};
