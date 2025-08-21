import React from 'react'
import { StyleSheet, View, Text, Image, TouchableOpacity, Dimensions} from 'react-native'
import { Root, Popup } from 'popup-ui'
const left_image = require('./images/left.png')
const right_image = require('./images/right.png')
const empty_image = require('./images/center.png')
const left_aide_image = require('./images/left_aide.png')
const right_aide_image = require('./images/right_aide.png')
console.disableYellowBox = true;
var showHelp = false;
const target = [
              [left_image,left_image,left_image,left_image,left_image,left_image,left_image],
              [left_image,left_image,left_image,left_image,left_image,left_image,left_image],
              [left_image,left_image,left_image,left_image,left_image,left_image,left_image],
              [left_image,left_image,left_image,empty_image,right_image,right_image,right_image],
              [right_image,right_image,right_image,right_image,right_image,right_image,right_image],
              [right_image,right_image,right_image,right_image,right_image,right_image,right_image],
              [right_image,right_image,right_image,right_image,right_image,right_image,right_image]];
 const initial = [[right_image,right_image,right_image,right_image,right_image,right_image,right_image],
                [right_image,right_image,right_image,right_image,right_image,right_image,right_image],
                [right_image,right_image,right_image,right_image,right_image,right_image,right_image],
                [right_image,right_image,right_image,empty_image,left_image,left_image,left_image],
                [left_image,left_image,left_image,left_image,left_image,left_image,left_image],
                [left_image,left_image,left_image,left_image,left_image,left_image,left_image],
                [left_image,left_image,left_image,left_image,left_image,left_image,left_image]];

class Principal extends React.Component {
constructor(props) {
    super(props)
    this.state = this.getInitialState();
    global.emptyI = 3;
    global.emptyJ = 3;
    global.winner = false;
    global.start = false;
    const win = Dimensions.get('window');
    global.widthImage = Math.floor((win.width/7) -1);

 }
getInitialState = () => ({
  matrix: [[right_image,right_image,right_image,right_image,right_image,right_image,right_image],
               [right_image,right_image,right_image,right_image,right_image,right_image,right_image],
               [right_image,right_image,right_image,right_image,right_image,right_image,right_image],
               [right_image,right_image,right_image,empty_image,left_image,left_image,left_image],
               [left_image,left_image,left_image,left_image,left_image,left_image,left_image],
               [left_image,left_image,left_image,left_image,left_image,left_image,left_image],
               [left_image,left_image,left_image,left_image,left_image,left_image,left_image]],
   score: 0,
  })

 imageClick =(i, j)=> {

 if(global.start == true) {
    let matrix = this.state.matrix;
    let score = this.state.score;
    let compareI = Math.abs(i - global.emptyI);
    let compareJ = Math.abs(j - global.emptyJ);

    if ((compareI == 1 && compareJ ==2 ) || (compareI == 2 && compareJ == 1 )) {
        matrix[global.emptyI][global.emptyJ] = matrix[i][j];
        matrix[i][j] =  empty_image;
        global.emptyI = i;
        global.emptyJ = j;
        score ++;
        this.state = {score : score};
        //this.state = {matrix, matrix};
        this.setState({matrix,score});
        this.state = {score : score};
    }
    if(JSON.stringify(matrix) === JSON.stringify(target)) {
       global.winner = true;
       global.start = false;
       this.showSuccess();
       }
  }
}
showSuccess =()=> {
let score = this.state.score;
const message = score.toString();
 Popup.show({
                         type: 'Success',
                         title: 'SMAK',
                         button: true,
                         textBody: 'Félicitation, vous avez gagné!, votre score est'.concat(": ", message),
                         buttonText: 'Ok',
                         callback: () => Popup.hide()
                         })
}
startGame =()=> {
    global.start = true;
    if(showHelp == false) {
    this.help();
    }
    showHelp = true;
}

help =()=> {
Popup.show({
   type: 'Success',
   title: 'SMAK',
   button: true,
   textBody: 'Le principe de jeu est très simple, il suffit de permuter les balles rouges et bleues, la balle à déplacer doit former avec la case vide un L (comme le déplacement du cavalier aux échecs)',
   butonText: 'Compris!',
   callback: () => Popup.hide()
  })
}
initGame =()=> {
    global.start = true;
    global.emptyI = 3;
    global.emptyJ = 3;
    global.winner = false;
    this.setState(this.getInitialState());
}
componentDidMount() {
 // this.help();
}

componentDidUpdate() {
  //this.help();
}
render() {
    const {score} = this.state.score;
    return (
<Root>
<View style={styles.container_global_style}>
      <Text style={styles.score_text_style}>Score : {this.state.score}</Text>

      <View style={styles.matrix_style}>
      {
            this.state.matrix.map((row, i)=>
            <View style={styles.matrix_line_style} key={i}>
                 {row.map((col, j)=>
                     <TouchableOpacity activeOpacity = { .5 } onPress={this.imageClick.bind(this, i, j) } style={styles.ball_style} key={(i+1) * (j+8)}>
                         <Image source={this.state.matrix[i][j]}   style={{ height: global.widthImage, width: global.widthImage }}/>
                     </TouchableOpacity>
                 )}
            </View>)
       }
       </View>

            <View style={styles.help_style}>
                <Image source={left_aide_image}   style={{ height: 40, width: 50 }}/>
                <Image source={right_aide_image}   style={{ height: 40, width: 50 }}/>

            </View>
            <View style={styles.action_style}>
                <TouchableOpacity style={styles.container_action_style}  activeOpacity = { .5 }   onPress={ this.startGame }>
                    <Text style={styles.button_style}> Démarrer </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.container_action_style} activeOpacity = { .5 }  onPress={ this.initGame }>
                    <Text style={styles.button_style}> Réinitialiser </Text>
                </TouchableOpacity>

            </View>

</View>

</Root>

);
}
}
const styles = StyleSheet.create(
{
container_left: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
},
help_style: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
},
action_style: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
},
matrix_style:
{
    flex: 4,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    //borderWidth: 1,
    //backgroundColor:'red',
},
ball_style: {
    borderWidth: 0.5,
    //backgroundColor:'red',
},
matrix_line_style:
{
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
 },
container_global_style:
{
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:20,
    paddingTop:50,
    paddingBottom:10,
},
score_text_style:
{
    flex: 0.5,
    fontSize: 20,
    fontWeight: "bold",
},
button_style:
{
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
    marginLeft:10,
    marginRight:10,
},
container_action_style:{
    marginTop:10,
    paddingTop:10,
    paddingBottom:10,
    marginLeft:30,
    marginRight:30,
    backgroundColor:'#CC0B31',
    borderRadius:10,
    borderWidth: 1,
    borderColor: '#fff',
}
});
export default Principal
