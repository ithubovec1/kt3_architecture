class DataExporter {
  export(data) {
    throw new Error('Метод export должен быть реализован');
  }
}

class ExcelExporter extends DataExporter {
  export(data) {
    console.log(`Экспорт ${data.length} записей в Excel`);
  }
}

class PDFExporter extends DataExporter {
  export(data) {
    console.log(`Экспорт ${data.length} записей в PDF`);
  }
}

class ReportGenerator {
  constructor(exporter) {
    this.exporter = exporter; 
  }
  generate(data) {
    this.exporter.export(data);
  }
}

const excelReport = new ReportGenerator(new ExcelExporter());
const pdfReport = new ReportGenerator(new PDFExporter());

excelReport.generate(['data1', 'data2']); 
pdfReport.generate(['data1', 'data2']);