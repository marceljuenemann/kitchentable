import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

/**
 * The photo guideline, over the photo grid in onboarding and under it on the profile tab, with a
 * "Why?" button whose tooltip explains it. A tap opens the tooltip (Material's alone would only
 * open on hover or a long press) and a tap anywhere else closes it. Its text size and spacing come
 * from the class the caller puts on it (a step subtitle, `.kt-fine-print`).
 */
@Component({
  selector: 'app-photo-guideline',
  standalone: true,
  imports: [MatIconModule, MatTooltipModule],
  template: `
    <strong
      >Show off your personality, not your body. No nudity, nipples or anything sexual, whatever
      your
      <span class="nowrap"
        >gender.<button
          #tooltip="matTooltip"
          type="button"
          class="why"
          aria-label="Why?"
          matTooltipClass="kt-tooltip"
          [matTooltip]="why"
          (click)="tooltip.show()"
        >
          <mat-icon>help_outline</mat-icon>
        </button></span
      ></strong
    >
  `,
  styles: `
    :host {
      display: block;
    }

    // Keeps the button on the same line as the last word.
    .nowrap {
      white-space: nowrap;
    }

    .why {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      margin: -4px 0 -4px 2px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: none;
      color: var(--mat-sys-primary);
      vertical-align: middle;
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid var(--mat-sys-primary);
      }

      mat-icon {
        width: 18px;
        height: 18px;
        font-size: 18px;
      }
    }
  `,
})
export class PhotoGuidelineComponent {
  readonly why =
    'Nothing shameful about bodies or sex! But consent matters ' +
    'and there are plenty of apps for connecting over looks already. Kitchen Table is about ' +
    'finding people whose personalities and relationship ideas match yours.';
}
