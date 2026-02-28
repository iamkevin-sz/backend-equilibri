import footprintApi from './footprintApi.js'

export const getEmissionsReport = async (req, res) => {
  try {
    const countries = await footprintApi.getCountries();
    
    const limitCountries = countries.slice(0, 15); 
    const reportByYear = {};

    for (const country of limitCountries) {
      try {
        const countryData = await footprintApi.getDataForCountry(country.countryCode);
        
        if (countryData) {
          countryData.forEach(entry => {
            if (!reportByYear[entry.year]) reportByYear[entry.year] = [];
            
            reportByYear[entry.year].push({
              name: country.countryName,
              code: country.countryCode,
              carbon: entry.carbon || 0
            });
          });
        }
      } catch (err) {
        console.error(`Fallo en ${country.countryName}:`, err.message);
      }
    }

    res.json(reportByYear);

  } catch (error) {
    console.error('Error en el controlador:', error);
    res.status(500).json({ error: 'Error al procesar los datos', message: error.message });
  }
};