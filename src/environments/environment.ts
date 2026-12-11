import { Environment } from './environment.model';

/** Bản build production (`ng build`). Không bao giờ nạp mock. */
export const environment: Environment = {
  production: true,
  imports: [],
  providers: []
};
