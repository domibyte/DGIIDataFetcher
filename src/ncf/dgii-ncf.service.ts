import { Injectable } from '@nestjs/common';
import * as puppeteer from 'puppeteer';

export interface ConsultarNCFResult {
  success: boolean;
  message: string;
  data: {
    rnc: string | null;
    razonSocial: string | null;
    tipoComprobante: string | null;
    ncf: string | null;
    estado: string | null;
    vigencia: string | null;
  } | null;
  info?: string | null;
  error?: string;
}

@Injectable()
export class DgiiNcfService {
  async consultarNCF(rnc: string, ncf: string): Promise<ConsultarNCFResult> {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    try {
      await page.goto(
        process.env.DGII_NCF_TARGET ||
          'https://www.dgii.gov.do/servicios/consultas/Paginas/ConsultaNCF.aspx',
        { waitUntil: 'networkidle2' },
      );

      await page.type('#cphMain_txtRNC', rnc);
      await page.type('#cphMain_txtNCF', ncf);
      await page.click('#cphMain_btnConsultar');

      try {
        await page.waitForSelector('#cphMain_pResultado', { timeout: 5000 });
      } catch {
        const mensajeError = await page.evaluate(() => {
          const msgEl = document.getElementById('cphMain_lblInformacion');
          return (
            msgEl?.textContent?.trim() ||
            'No se pudo obtener respuesta del servidor'
          );
        });
        await browser.close();
        return {
          success: false,
          message: mensajeError,
          data: null,
        };
      }

      const mensajeError = await page.evaluate(() => {
        const msgEl = document.getElementById('cphMain_lblInformacion');
        return msgEl?.textContent?.trim() || null;
      });

      const resultado = await page.evaluate(() => {
        const getText = (id: string): string | null => {
          const el = document.getElementById(id);
          const text = el?.textContent?.trim();
          return text === undefined ? null : text;
        };

        return {
          rnc: getText('cphMain_lblRncCedula'),
          razonSocial: getText('cphMain_lblRazonSocial'),
          tipoComprobante: getText('cphMain_lblTipoComprobante'),
          ncf: getText('cphMain_lblNCF'),
          estado: getText('cphMain_lblEstado'),
          vigencia: getText('cphMain_lblVigencia'),
        };
      });

      if (!resultado.rnc) {
        return {
          success: false,
          message: 'No se encontró el comprobante',
          info: mensajeError || null,
          data: null,
        };
      }

      return {
        success: true,
        message: 'Consulta realizada correctamente',
        data: resultado,
      };
    } catch (error: unknown) {
      console.error('Error al consultar el NCF:', error);

      const message =
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof (error as Record<string, unknown>).message === 'string'
          ? (error as { message: string }).message
          : String(error);

      return {
        success: false,
        message: 'Ocurrió un error al consultar la DGII',
        error: message,
        data: null,
      };
    } finally {
      await browser.close();
    }
  }
}
