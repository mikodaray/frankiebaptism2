import { html } from 'lit-html';
import { getRecipient } from '../api/services';
import { invitation } from '../templates';

/**
 * @description Renders the details of an invitation for a recipient. The recipient's name is
 * resolved either from the database (when an `:id` route param is present) or from a `name`
 * URL query parameter (e.g. `/pokana?name=John%20Doe`), which requires no backend at all.
 * @param {PageJS.Context} ctx - The context object to use for rendering the details.
 * @param {Function} next - The next function in the middleware chain.
 */
export async function invitationView(ctx, next) {
  const { baseUrl, params: { id }, querystring } = ctx;
  const name = id ? (await getRecipient(id)).name : new URLSearchParams(querystring).get('name') ?? '';

  const template = invitation(html`<span class="recipient">${name}</span>`, baseUrl);
  ctx.render(template);

  next();
}