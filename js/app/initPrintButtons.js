/**
 * Make every button with data-action="print" open the print dialog.
 *
 * Uses one listener on the page, so buttons drawn later work too.
 * In the print dialog people can also choose "Save as PDF".
 */
export function initPrintButtons() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="print"]');
    if (button) window.print();
  });
}
