function SinhVien(fullName, ID, dateOfBirth, sex, homeTown) {
    this.fullName = fullName,
    this.ID = ID,
    this.dateOfBirth = dateOfBirth,
    this.sex = sex,
    this.homeTown = homeTown
    
    this.getInfo = () => {
        return `${this.fullName}, ${this.ID}, ${this.dateOfBirth}, ${this.sex}, ${this.homeTown}`;
    }
}

console.log(new SinhVien("Mốc", "39", 2004, "male", "Vietnam").getInfo());