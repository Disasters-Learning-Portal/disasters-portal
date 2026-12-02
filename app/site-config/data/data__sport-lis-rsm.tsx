
import type { DataContent } from "@/app/site-config/types";

export const DATA__SPORT_LIS_RSM: DataContent = {
  id: "sport-lis-rsm",

  contentType: "data",

  title: "SPoRT LIS Relative Soil Moisture (RSM)",

  description:
    "The NASA SPoRT Land Information System (SPoRT-LIS) Relative Soil Moisture (RSM) product characterizes soil wetness relative to the wilting point and saturation limits of different soil types. This near-real-time product provides normalized soil moisture estimates at multiple soil depths, supporting drought monitoring, agricultural assessment, wildfire risk assessment, and evaluation of flood potential associated with saturated soils.",

  thumbnailImage: {
    src: "/img/event/template-hero.webp",
    alt: "SPoRT LIS Relative Soil Moisture",
  },

  horizontalImage: {
    src: "/img/event/template-hero.webp",
    alt: "SPoRT LIS Relative Soil Moisture",
  },

  verticalImage: {
    src: "/img/event/template-hero.webp",
    alt: "SPoRT LIS Relative Soil Moisture",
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

  relatedContent: ["sport-lis-vsm-percentile"],

  body: [
    {
      type: "text",
      heading: "Summary",
      paragraphs: [
        "The NASA Land Information System (LIS) is a high-performance land surface modeling and data assimilation system used to characterize land surface states and fluxes by integrating satellite-derived datasets, ground-based observations, and model reanalyses. The NASA Short-term Prediction Research and Transition (SPoRT) Center at Marshall Space Flight Center (MSFC) developed a real-time configuration of LIS (SPoRT-LIS), which is designed for use in experimental operations by domestic and international users. SPoRT-LIS is an observation-driven historical and real-time modeling system that runs the Noah land surface model across the contiguous United States (CONUS). It provides soil moisture estimates at approximately 3-km horizontal grid spacing over a 2-meter-deep soil column and has been validated for regional applications and against U.S. Drought Monitor products.",
        "SPoRT-LIS uses a 33-year soil moisture climatology spanning 1981–2013. Historical and real-time simulations are driven by atmospheric analyses from the operational North American Land Data Assimilation System Phase 2 (NLDAS-2) through four days prior to the current time, and by the National Centers for Environmental Prediction (NCEP) Global Data Assimilation System (GDAS) in combination with hourly Multi-Radar Multi-Sensor (MRMS) precipitation estimates from four days prior to the present. A unique feature of SPoRT-LIS is the incorporation of daily, real-time satellite retrievals of Visible Infrared Imaging Radiometer Suite (VIIRS) Green Vegetation Fraction (GVF) since 2012, which results in more representative estimates of evapotranspiration and soil moisture than those obtained using a fixed seasonal depiction of vegetation in the model.",
        "The 33-year soil moisture climatology also provides the historical reference for real-time soil moisture percentiles evaluated for counties across the contiguous United States and at each modeled grid point. Present-day soil moisture analyses are compared with daily historical distributions to determine how unusually wet or dry conditions are for a specific day of the year. While soil moisture percentiles characterize conditions relative to historical distributions, the Relative Soil Moisture (RSM) product characterizes current soil wetness relative to the physical moisture limits of each soil type.",
      ],
    },

    {
      type: "text",
      heading: "Suggested Use",
      paragraphs: [
        "This product can be used for drought assessment, wildfire risk assessment, agricultural monitoring, and evaluation of flood potential associated with heavy precipitation and near-saturated soils. Relative soil moisture provides information about antecedent soil moisture conditions, which influence the capacity of soils to absorb additional precipitation and the potential for surface runoff.",
        "Relative soil moisture (RSM) is defined as the difference between the modeled volumetric soil moisture and the soil wilting point, divided by the difference between the saturation and wilting point reference values for a given soil classification. Expressed as a percentage, RSM characterizes soil wetness relative to these physical reference limits, conceptually similar to how relative humidity characterizes atmospheric moisture relative to saturation. This normalization accounts for differences in the water-holding characteristics of soil texture classifications based on their sand, silt, and clay composition.",
        "Relative soil moisture is displayed using a 20-class, multicolor classified color ramp. Values are scaled from 0% (the wilting point) to 100% (full saturation) at each modeled grid point. Low RSM values indicate limited moisture availability for vegetation, while high RSM values indicate that soils are approaching saturation and may have reduced capacity to absorb additional precipitation.",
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
        "The quality of SPoRT-LIS output depends on the quality of the input forcing analyses. Occasional soil moisture artifacts may appear in the spatial maps due to quality control issues in the input datasets. These artifacts may manifest as unusually low or high relative soil moisture values, particularly along international borders and coastlines, or as isolated dry bull's-eyes near rain gauges with data quality issues.",
        "Relative soil moisture estimates also depend on the soil texture classifications and associated wilting point and saturation parameters prescribed within the land surface model. Consequently, localized soil characteristics and moisture conditions may not be fully represented at the model's horizontal grid spacing.",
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
        "Approximately 3 km horizontal grid spacing. Soil moisture estimates are generated across four model layers spanning a 2-meter-deep soil column: 0–10 cm, 10–40 cm, 40–100 cm, and 100–200 cm.",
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
        "NASA, SPoRT, LIS, Noah, VIIRS, NLDAS-2, GDAS, MRMS, Relative Soil Moisture, RSM, Soil Moisture, Volumetric Soil Moisture, Soil Saturation, Wilting Point, Root Zone Soil Moisture, Soil Texture, Land Surface Modeling, Hydrology, Drought, Flooding, Wildfire Risk, Agriculture, Antecedent Soil Moisture, Surface Runoff, Near Real-Time, Disaster Response",
      ],
    },

    {
      type: "text",
      heading: "Further References",
      paragraphs: [
        "NASA SPoRT Project Page: https://weather.ndc.nasa.gov/sport/",
        "Real-Time SPoRT-LIS Viewer: https://weather.ndc.nasa.gov/sport/viewer/?dataset=lis_conus&product=rsoim0-100",
        "NASA Land Information System Project Page: https://lis.gsfc.nasa.gov/",
      ],
    },
  ],
};
