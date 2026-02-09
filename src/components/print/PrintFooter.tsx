export const PrintFooter = () => {
  return (
    <div className="print-footer hidden print:block fixed bottom-0 left-0 right-0 border-t border-border py-2 bg-white">
      <div className="flex items-center justify-between text-xs text-muted-foreground px-8">
        <span>ONG FODDE - Document confidentiel</span>
        <span>Page <span className="page-number"></span></span>
      </div>
    </div>
  );
};
