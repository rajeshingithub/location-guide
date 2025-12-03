import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LocationService } from '../../services/location.service';
import { Location } from '../../models/location.model';

@Component({
  selector: 'app-location-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './location-details.component.html',
  styleUrl: './location-details.component.css'
})
export class LocationDetailsComponent implements OnInit {
  location: Location | undefined;
  locationId: string = '';
  headerImageCss: string = '';

  // Static Map Variables
  mapPins: any[] = [];
  activePinId: string | null = null;
  // Placeholder map image - Replace with your screenshot later
  staticMapUrl: string = '/assets/images/image.png';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private locationService: LocationService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.locationId = params['id'];
      this.location = this.locationService.getLocationById(this.locationId);

      this.setHeaderImage();
      this.prepareMapPins();
    });
  }

  // 1. Prepare Pins based on X/Y coordinates in your service
  prepareMapPins(): void {
    this.mapPins = [];
    if (this.location && this.location.categories) {
      this.location.categories.forEach(cat => {
        if (['Temples', 'Scenery'].includes(cat.name)) {
          cat.places.forEach(place => {
            // Only add if x/y coordinates exist
            if (place.x !== undefined && place.y !== undefined) {
              this.mapPins.push({
                ...place,
                categoryName: cat.name
              });
            }
          });
        }
      });
    }
  }

  // 2. Click handler for Map Pins
  togglePin(pinId: string): void {
    if (this.activePinId === pinId) {
      this.activePinId = null; // Close if clicking same pin
    } else {
      this.activePinId = pinId; // Open new pin
    }
  }

  // 3. Header Logic
  setHeaderImage(): void {
    if (!this.location) return;
    const name = this.location.name.toLowerCase();
    let imageName = 'banaras.png';

    if (name.includes('varanasi') || name.includes('banaras')) {
      imageName = 'banaras.png';
      // Optional: Set specific map image for Varanasi
      // this.staticMapUrl = 'assets/images/varanasi-map.jpg';
    } else if (name.includes('mathura')) {
      imageName = 'mathura.png';
    } else if (name.includes('ujjain')) {
      imageName = 'ujjain.png';
    } else if (name.includes('khajuraho')) {
      imageName = 'khajuraho.png';
    }

    this.headerImageCss = `url('/assets/images/${imageName}')`;
  }

  isLargeCategory(name: string): boolean {
    const largeOnes = ['Temples', 'Scenery', 'Varanasi Temples'];
    return largeOnes.includes(name);
  }

  navigateToCategory(categoryId: string): void {
    this.router.navigate(['/location', this.locationId, 'category', categoryId]);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}