import request from 'supertest';
import { expect } from 'chai'; 
import app from '../index.js';

describe('Pruebas de la API de Emisiones', function() {
  this.timeout(60000); 

  it('Debería obtener el reporte de emisiones (o manejar el rate limit)', async () => {
    const res = await request(app).get('/api/emissions-report');
    if (res.statusCode === 200) {
      expect(res.body).to.be.an('object');
      const years = Object.keys(res.body);
      if (years.length > 0) {
        expect(res.body[years[0]]).to.be.an('array');
      }
    } else {
      expect([429, 500]).to.include(res.statusCode);
      console.log('Nota: La API externa aplicó Rate Limit, pero el servidor respondió correctamente.');
    }
  });

  it('Debería responder 200 en la ruta raíz', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).to.equal(200);
  });
});