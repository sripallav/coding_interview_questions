public class CharacterFrequency {
    public static void main(String [] args){

        String str = "Sripallav";

        char [] arr = str.toCharArray();

        boolean[] visited = new boolean[str.length()];

        for(int i=0;i<str.length();i++){

            if(visited[i]){
                continue;
            }

            int count = 1;

            for(int j=i+1;j<str.length();j++){

                if(arr[i] == arr[j]){

                    count++;

                    visited[j] = true;

                }
            }

            System.out.println(arr[i] + "=>" + count);
        }
    }
    
}
