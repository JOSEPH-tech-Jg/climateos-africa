import { Injectable } from '@nestjs/common';

@Injectable()
export class ClimateAIService {
  async listModels() {
    return {
      models: [
        { name: 'crop-recommendation', version: '0.1.0', type: 'classification', status: 'not_loaded' },
        { name: 'disease-detection', version: '0.1.0', type: 'computer-vision', status: 'not_loaded' },
        { name: 'flood-prediction', version: '0.1.0', type: 'regression', status: 'not_loaded' },
        { name: 'drought-prediction', version: '0.1.0', type: 'regression', status: 'not_loaded' },
        { name: 'yield-forecast', version: '0.1.0', type: 'regression', status: 'not_loaded' },
        { name: 'carbon-measurement', version: '0.1.0', type: 'regression', status: 'not_loaded' },
        { name: 'agricultural-credit-scoring', version: '0.1.0', type: 'classification', status: 'not_loaded' },
        { name: 'market-demand-forecast', version: '0.1.0', type: 'regression', status: 'not_loaded' },
      ],
    };
  }

  async predict(modelName: string, inputs: any) {
    return {
      model: modelName,
      version: '0.1.0',
      prediction: {
        model: modelName,
        note: 'Placeholder prediction - no trained model loaded',
        inputs_received: inputs,
      },
      confidence: null,
      generated_at: new Date().toISOString(),
    };
  }
}
