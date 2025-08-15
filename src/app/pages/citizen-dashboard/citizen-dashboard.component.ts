import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { STATES_AND_CITIES } from 'src/app/shared/data/states-and-cities';

interface Complaint {
  id: number;
  title: string;
  description: string;
  date: string;
  status: 'Pending' | 'Resolved';
  attachment_path?: string; // <-- add this line
}

interface UpdateProfileResponse {
  success: boolean;
  message?: string;
  user?: {
    id: number;
    name: string;
    mobile: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
}

@Component({
  selector: 'app-citizen-dashboard',
  templateUrl: './citizen-dashboard.component.html',
  styleUrls: ['./citizen-dashboard.component.scss']
})
export class CitizenDashboardComponent implements OnInit {

  
  selectedTab: 'profile' | 'fileComplaint' | 'myComplaints' = 'profile';
  isDragOver = false;
  profileForm: FormGroup;
  complaintForm: FormGroup;
  complaints: Complaint[] = [];
selectedFile: File | null = null;
  successMessage = '';
  errorMessage = '';


  states: string[] = [];
  cities: string[] = [];
  // Add these at the top

complaintTypes = [
  {
    name: 'Birth & Death Certificates',
    subTypes: [
      'Delay in issuance of certificate',
      'Delay in registration',
      'Excess levy of Charges',
      'Rectification of Death & Birth Certificate',
      'Rectification of Death and Birth Certificate',
      'Issuance of Death and Birth Certificate',
      'Others'
    ]
  },
  {
    name: 'Building Permission',
    subTypes: [
      'Building Plan Approval',
      'Certified Copy of Building Plan Approval',
      'Issuance of NOC',
      'Issue of Non Due Certificate',
      'Issue of Occupancy Certificate',
      'Land Use Information',
      'Permission not being Granted despite of being applied in the system'
    ]
  },
  {
    name: 'Business/Trade Licence',
    subTypes: [
      'Advertisement',
      'Amount Debited from bank but it is not updated on payment screen of portal page',
      'Applied for change of item and amount but its not updated',
      'Others',
      'Unable to download the receipt after payment',
      'Issuance of fresh or renewal trade License',
      'Paid receipt details is not reflected',
      'Trade without licence',
      'Unable to access payment gateway page',
      'Unable to apply for renewal of trade licence due to previous application status',
      'Unable to download the duplicate trade license certificate',
      'Unauthorised store of explosive',
      'Unauthorised stock of material'
    ]
  }
];

// Complaint Categories from your list
complaintCategories: any = { 
  "Water Supply and Sewerage": ["New Water Connection","Water Connection Disconnection/Reconnection","Water Connection Transfer","Water Quality Issues","Irregular Water Supply","Water Leakage/Pipe Burst","Water Meter Issues","Water Bill Discrepancy","Sewerage Connection Issues","Sewerage Blockage/Overflow","Manholes Issues"],
  "Solid Waste Management": ["Garbage Collection Issues","Door-to-Door Collection Problems","Irregular Collection Schedule","Overflowing Dustbins","Waste Segregation Issues","Dumping in Public Places","Street Sweeping Problems","Cleaning of Public Areas","Waste Processing Plant Issues"],
  "Roads and Infrastructure": ["Road Repair/Maintenance","Potholes","Road Construction Issues","Footpath Problems","Drainage Issues","Storm Water Management","Road Encroachment","Traffic Issues","Unauthorized Construction on Roads"],
  "Street Lighting": ["Non-functional Street Lights","New Street Light Installation","Street Light Maintenance","LED Light Replacement","Electrical Issues","Cable/Wire Problems"],
  "Property Tax": ["Property Tax Assessment","Tax Payment Issues","Property Tax Calculation Errors","Self-Assessment Problems","Property Transfer Issues","Tax Notice Issues","Bifurcation/Amalgamation of Properties"],
  "Trade License and Business": ["New Trade License Application","Trade License Renewal","License Transfer","License Cancellation","Business Registration Issues","Commercial Permit Problems","Fire NOC Related Issues"],
  "Building and Construction": ["Building Plan Approval","Building Permit Issues","Construction Violations","Unauthorized Construction","Building Completion Certificate","Occupancy Certificate","Layout Approval Issues"],
  "Birth and Death Registration": ["Birth Certificate Issues","Death Certificate Issues","Correction in Certificates","Duplicate Certificate Request","Name Addition/Deletion","Late Registration Issues"],
  "Marriage Registration": ["Marriage Registration Application","Marriage Certificate Issues","Correction in Marriage Certificate","Duplicate Marriage Certificate"],
  "Parks and Public Spaces": ["Park Maintenance Issues","Playground Problems","Public Garden Issues","Unauthorized Activities in Parks","Equipment Repair in Parks","Safety Issues in Public Spaces"],
  "Public Health and Sanitation": ["Public Toilet Issues","Cleaning of Public Toilets","Community Toilet Problems","Sanitation Worker Issues","Health and Safety Violations","Vector Control Issues"],
  "Markets and Commercial Areas": ["Market Area Cleaning","Vendor License Issues","Market Infrastructure Problems","Unauthorized Vendors","Market Facility Issues"],
  "Civic Amenities": ["Community Hall Booking","Crematorium/Burial Ground Issues","Ambulance Service Issues","Public Convenience Issues","Government Office Access Problems"],
  "Environmental Issues": ["Air Pollution","Noise Pollution","Water Pollution","Tree Cutting/Plantation Issues","Environmental Violations","Green Cover Issues"],
  "Housing and Slum Issues": ["Slum Improvement Issues","Housing Scheme Problems","Rehabilitation Issues","Basic Amenities in Slums","Housing Subsidy Issues"],
  "Revenue and Finance": ["Bill Payment Issues","Service Charge Problems","Fee Structure Queries","Refund Issues","Online Payment Problems"],
  "Legal and Documentation": ["Land Records Issues","Property Documentation","Legal Compliance Issues","Court Order Implementation","RTI Related Issues"],
  "Fire and Emergency Services": ["Fire Safety Issues","Emergency Response Problems","Fire NOC Issues","Disaster Management Issues","Emergency Vehicle Access"],
  "Transport and Traffic": ["Public Transport Issues","Traffic Management Problems","Parking Issues","Vehicle Registration Issues","Transport Infrastructure"],
  "Utilities and Services": ["Electricity Issues","Internet/Digital Services","Cable/Communication Issues","Gas Connection Issues","Other Utility Problems"],
  "Security and Safety": ["Public Safety Issues","Security Concerns","CCTV Related Issues","Women Safety Issues","Child Safety Concerns"],
  "Administrative Services": ["Service Delivery Issues","Officer Behavior/Conduct","Corruption Complaints","Procedural Issues","Time Delay in Services"],
  "Information and Communication": ["Information Access Issues","Website/Portal Problems","Communication Gaps","Notification Issues","Public Awareness Problems"],
  "Others": ["General Complaints","Suggestions for Improvement","Feedback on Services","Miscellaneous Issues","Any Other Urban Issues"]
};
complaintCategoriesKeys = Object.keys(this.complaintCategories);
subTypes: string[] = [];




  constructor(private fb: FormBuilder, private authService: AuthService) {
    // Profile form
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      mobile: [{ value: '', disabled: true }],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    });

// Complaint form
this.complaintForm = this.fb.group({
  title: ['', Validators.required],
  type: ['', Validators.required],       // required
  subType: ['',],    // required
  category: ['',],  // required
  description: ['', Validators.required],
  attachment: [null]  // new file control
});


  }

  ngOnInit(): void {

     this.states = Object.keys(STATES_AND_CITIES);
     
    const user = JSON.parse(localStorage.getItem('citizen') || '{}');
    if (user) {
  this.profileForm.patchValue({
    name: user.name || '',
    mobile: user.mobile || '',
    address: user.address || '',
    state: user.state || '',
    pincode: user.pincode || ''
  });

  if (user.state) {
    this.cities = STATES_AND_CITIES[user.state] || [];
    this.profileForm.patchValue({ city: user.city || '' });
  }
}

    this.loadComplaints();
  }

  selectTab(tab: 'profile' | 'fileComplaint' | 'myComplaints') {
    this.selectedTab = tab;
    this.successMessage = '';
    this.errorMessage = '';
  }

 onStateChange(event: Event) {
    const selectedState = (event.target as HTMLSelectElement)?.value;
    if (selectedState) {
      this.cities = STATES_AND_CITIES[selectedState] || [];
      this.profileForm.patchValue({ city: '' }); // reset city selection
    } else {
      this.cities = []; // no cities if no state is selected
      this.profileForm.patchValue({ city: '' });
    }
  }

  // Profile update

// saveProfile() {
//   const profileData = this.profileForm.getRawValue();
//   this.authService.updateCitizenProfile(profileData).subscribe({
//     next: (res: UpdateProfileResponse) => {
//       this.successMessage = 'Profile updated successfully!';
//       this.errorMessage = '';
//       if (res.user) {
//         localStorage.setItem('citizen', JSON.stringify(res.user));
//       }
//     },
//     error: err => {
//       this.errorMessage = err.error?.message || 'Error updating profile';
//       this.successMessage = '';
//     }
//   });
// }

saveProfile() {
  const profileData = this.profileForm.getRawValue();
  this.authService.updateCitizenProfile(profileData).subscribe({
    next: (res: UpdateProfileResponse) => {
      this.successMessage = 'Profile updated successfully!';
      this.errorMessage = '';
      
      if (res.user) {
        localStorage.setItem('citizen', JSON.stringify(res.user));
      }

      // Auto-hide success message after 3 seconds
      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    },
    error: err => {
      this.errorMessage = err.error?.message || 'Error updating profile';
      this.successMessage = '';

      // Auto-hide error message after 3 seconds
      setTimeout(() => {
        this.errorMessage = '';
      }, 3000);
    }
  });
}



onFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  this.complaintForm.patchValue({ attachment: file });
}

onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    this.selectedFile = input.files[0];
    console.log('Selected file:', this.selectedFile);
  }
}

submitComplaint() {
  if (this.isComplaintSubmitDisabled) {
    this.errorMessage = 'Please fill all required fields for complaint.';
    return;
  }

  const formData = new FormData();
  const complaintData = this.complaintForm.value;

  formData.append('title', complaintData.title);
  formData.append('type', complaintData.type);
  if (complaintData.subType) formData.append('subType', complaintData.subType);
  if (complaintData.category) formData.append('category', complaintData.category);
  formData.append('description', complaintData.description);

  // Append the selected file if any
  if (this.selectedFile) {
    formData.append('attachment', this.selectedFile);
  }

  const citizen = JSON.parse(localStorage.getItem('citizen') || '{}');
  const headers = { 'x-citizen-mobile': citizen.mobile };

  this.authService.fileComplaint(formData, headers).subscribe({
    next: res => {
      this.successMessage = 'Complaint submitted successfully!';
      this.errorMessage = '';
      this.complaintForm.reset();
      this.selectedFile = null; // reset selected file
      this.subTypes = [];
      this.loadComplaints(); // reload complaints
    },
    error: err => {
      this.errorMessage = err.error?.message || 'Error submitting complaint';
      this.successMessage = '';
    }
  });
}

onTypeChange(event: Event) {
  const typeName = (event.target as HTMLSelectElement).value;
  const selected = this.complaintTypes.find(t => t.name === typeName);
  this.subTypes = selected ? selected.subTypes : [];

  // Reset subType and category
  this.complaintForm.patchValue({ subType: '', category: '' });

  // Only require subType if visible
  const subTypeControl = this.complaintForm.get('subType');
  if (this.subTypes.length > 0) {
    subTypeControl?.setValidators([Validators.required]);
  } else {
    subTypeControl?.clearValidators();
  }
  subTypeControl?.updateValueAndValidity();

  // Category is required if type is selected
  const categoryControl = this.complaintForm.get('category');
  if (typeName) {
    categoryControl?.setValidators([Validators.required]);
  } else {
    categoryControl?.clearValidators();
  }
  categoryControl?.updateValueAndValidity();
}

get isComplaintSubmitDisabled(): boolean {
  const type = this.complaintForm.get('type')?.value;
  const category = this.complaintForm.get('category')?.value;

  // subType required only if visible
  let subTypeValid = true;
  if (this.subTypes.length > 0) {
    subTypeValid = !!this.complaintForm.get('subType')?.value;
  }

  return !(type && category && subTypeValid);
}

  // Load complaints
    loadComplaints() {
  this.authService.getMyComplaints().subscribe({
    next: (res: any[]) => {
      this.complaints = res.map(c => ({
        id: c.id,
      title: c.title || `${c.type} - ${c.sub_type}`, // fallback if title is empty
        description: c.description,
        date: new Date(c.created_at).toLocaleString(), // format date
        status: c.status,
        attachment_path: c.attachment_path // <-- map attachment
      }));
    },
    error: err => {
      console.error('Error loading complaints:', err);
    }
  });
}


onDragOver(event: DragEvent) {
  event.preventDefault();
  this.isDragOver = true;
}

onDragLeave(event: DragEvent) {
  event.preventDefault();
  this.isDragOver = false;
}

onFileDrop(event: DragEvent) {
  event.preventDefault();
  this.isDragOver = false;

  if (event.dataTransfer?.files.length) {
    this.selectedFile = event.dataTransfer.files[0];
    this.complaintForm.patchValue({ attachment: this.selectedFile });
  }
}

removeFile(event: Event) {
  event.stopPropagation(); // prevent click bubbling to input
  this.selectedFile = null;
  this.complaintForm.patchValue({ attachment: null });
}



}
