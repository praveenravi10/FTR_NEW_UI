import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {

  private container: HTMLElement | null = null;

  private getContainer(): HTMLElement {
    if (!this.container || !document.body.contains(this.container)) {
      this.container = document.createElement('div');
      this.container.className = 'ftr-notif-wrap';
      document.body.appendChild(this.container);
    }
    return this.container;
  }

  success(message: string, title: string = 'Success'): void { this.show('success', title, message); }
  error(message: string, title: string = 'Error'): void { this.show('error', title, message); }
  warning(message: string, title: string = 'Warning'): void { this.show('warning', title, message); }
  info(message: string, title: string = 'Info'): void { this.show('info', title, message); }

  confirm(opts: {
    title?: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    type?: 'danger' | 'warning';
    onConfirm: () => void;
    onCancel?: () => void;
  }): void {
    const iconClass = opts.type === 'warning' ? 'ftr-confirm-icon-warning' : 'ftr-confirm-icon-danger';
    const iconName  = opts.type === 'warning' ? 'exclamation-triangle' : 'trash-alt';

    const backdrop = document.createElement('div');
    backdrop.className = 'ftr-confirm-backdrop';
    backdrop.innerHTML = `
      <div class="ftr-confirm-box" onclick="event.stopPropagation()">
        <div class="ftr-confirm-icon ${iconClass}">
          <i class="fas fa-${iconName}"></i>
        </div>
        <p class="ftr-confirm-title">${this.esc(opts.title || 'Confirm')}</p>
        <p class="ftr-confirm-msg">${this.esc(opts.message)}</p>
        <div class="ftr-confirm-actions">
          <button class="ftr-confirm-no">${this.esc(opts.cancelLabel || 'Cancel')}</button>
          <button class="ftr-confirm-yes">${this.esc(opts.confirmLabel || 'Confirm')}</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const close = () => {
      (backdrop as HTMLElement).style.transition = 'opacity 0.2s';
      (backdrop as HTMLElement).style.opacity = '0';
      setTimeout(() => { if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop); }, 220);
    };

    (backdrop.querySelector('.ftr-confirm-yes') as HTMLElement)
      .addEventListener('click', () => { close(); opts.onConfirm(); });
    (backdrop.querySelector('.ftr-confirm-no') as HTMLElement)
      .addEventListener('click', () => { close(); if (opts.onCancel) opts.onCancel(); });
    backdrop.addEventListener('click', () => { close(); if (opts.onCancel) opts.onCancel(); });
  }

  private show(type: string, title: string, message: string): void {
    const container = this.getContainer();
    const icons: { [k: string]: string } = {
      success: 'check-circle',
      error:   'times-circle',
      warning: 'exclamation-triangle',
      info:    'info-circle'
    };

    const toast = document.createElement('div');
    toast.className = `ftr-notif ftr-notif-${type}`;
    toast.innerHTML = `
      <div class="ftr-notif-icon"><i class="fas fa-${icons[type]}"></i></div>
      <div class="ftr-notif-body">
        <p class="ftr-notif-title">${this.esc(title)}</p>
        <p class="ftr-notif-msg">${this.esc(message)}</p>
      </div>
      <button class="ftr-notif-close" type="button"><i class="fas fa-times"></i></button>
      <div class="ftr-notif-bar"></div>
    `;

    container.appendChild(toast);
    (toast.querySelector('.ftr-notif-close') as HTMLElement)
      .addEventListener('click', () => this.remove(toast));
    setTimeout(() => this.remove(toast), 5000);
  }

  private remove(toast: HTMLElement): void {
    if (!toast.parentNode) return;
    toast.classList.add('ftr-notif-out');
    setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 350);
  }

  private esc(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
