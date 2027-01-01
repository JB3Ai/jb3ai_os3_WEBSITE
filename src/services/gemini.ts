import type { GoogleGenAI } from '@google/genai';
import type { VideoGenerationConfig } from '../types';

export interface VideoOperation {
  done?: boolean;
  response?: {
    generatedVideos?: Array<{
      video?: {
        uri?: string;
      };
    }>;
  };
}

export const AI_SERVICE_UNAVAILABLE_MESSAGE =
  'AI features are demonstration-only until a secure server-side service is configured.';

export const isAiServiceConfigured = (): boolean => false;

const unavailableError = () => new Error(AI_SERVICE_UNAVAILABLE_MESSAGE);

export const getGenAiInstance = (): GoogleGenAI => {
  throw unavailableError();
};

export const checkApiKeySelection = async (): Promise<boolean> => false;

export const openApiKeySelection = async (): Promise<void> => {
  throw unavailableError();
};

export const generateVideo = async (_config: VideoGenerationConfig): Promise<VideoOperation> => {
  throw unavailableError();
};

export const waitForVideoOperation = async (_operation: VideoOperation): Promise<VideoOperation> => {
  throw unavailableError();
};

export const generateImage = async (_prompt: string, _aspectRatio = '1:1'): Promise<never> => {
  throw unavailableError();
};
