const Movie_info = {
  hero_name: "Vijay devarakonda",
  villan_name: "Ravi Teja",
  Movie_details: function () {
    return this.Hero_name + " " + this.villan_name;
  },
};
const Baahubali = {
  Hero_name: "Prabaas",
  villana_name: "Raana",
};
const Movie_result = Movie_info.Movie_details.bind(Baahubali);
console.log(Movie_result);
