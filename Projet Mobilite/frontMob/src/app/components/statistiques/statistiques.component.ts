import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanditatureService } from '../../services/canditature.service';

@Component({
  selector: 'app-statistiques',
  templateUrl: './statistiques.component.html'
})
export class StatistiquesComponent implements OnInit {

  constructor(
    private candidatureService: CanditatureService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // ✅ Exécuter uniquement côté navigateur
    if (isPlatformBrowser(this.platformId)) {
      import('@canvasjs/charts').then(CanvasJS => {
        this.candidatureService.getStatistiques().subscribe(data => {
          // créer les 3 charts
          this.createChart(CanvasJS, "pieChart", "pie", data, "Répartition par statut (Pie)");
          this.createChart(CanvasJS, "columnChart", "column", data, "Nombre de candidatures (Column)");
          this.createChart(CanvasJS, "doughnutChart", "doughnut", data, "Répartition (Doughnut)");
        });
      });
    }
  }

  createChart(CanvasJS: any, id: string, type: string, data: any, title: string) {
    const chart = new CanvasJS.Chart(id, {
      animationEnabled: true,
      theme: "light2",
      title: { text: title },
      data: [{
        type: type,
        indexLabel: "{label}: {y}",
        dataPoints: [
          { label: "En attente", y: data.EN_ATTENTE },
          { label: "En étude", y: data.EN_ETUDE },
          { label: "Acceptée", y: data.ACCEPTEE },
          { label: "Refusée", y: data.REFUSEE }
        ]
      }]
    });
    chart.render();
  }
}
